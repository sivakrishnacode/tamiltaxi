#!/usr/bin/env node
/**
 * Tamil Taxi load test: simulated driver and rider apps against a throwaway copy of the API (see README.md).
 *
 *   node run.mjs --api http://10.0.0.5:3000 --users lt-users.json --plan plans/connections.json \
 *     --stats "ssh target 'sh /opt/lt/stats.sh'" --out results-connections.json
 *
 * Each plan step sets how many drivers are online, how many riders have the app open and how many rides are booked a
 * minute; it ramps up, settles, then measures. A step passes when it meets the targets in SLO below.
 *
 * Drivers act like the driver app: a socket, `POST /drivers/me/online`, a GPS fix every 5 s, the demand map every
 * 2 min, accept an offer after 2-4 s, then drive to the pickup, arrive, start with the rider's OTP, drive, complete.
 * Riders act like the rider app: a socket, nearby vehicles every 15 s on Home, and when booking: quote, book, join
 * the trip room, alternatives every 10 s while searching, live locations, rate at the end.
 */
import { execFile } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';

// ---------------------------------------------------------------------------------------------------------------
// Shared: histograms that merge across threads.
// ---------------------------------------------------------------------------------------------------------------
const LOG_STEP = Math.log(1.04);
const N_BUCKETS = 400;
const bucketOf = (ms) => (ms < 1 ? 0 : Math.min(N_BUCKETS - 1, 1 + Math.floor(Math.log(ms) / LOG_STEP)));
const valueOf = (b) => (b === 0 ? 0.5 : Math.exp((b - 0.5) * LOG_STEP));
const newHist = () => ({ c: new Array(N_BUCKETS).fill(0), n: 0, sum: 0, max: 0 });
function addTo(h, ms) {
  h.c[bucketOf(ms)]++;
  h.n++;
  h.sum += ms;
  if (ms > h.max) h.max = ms;
}
function mergeHist(into, h) {
  for (let i = 0; i < N_BUCKETS; i++) into.c[i] += h.c[i];
  into.n += h.n;
  into.sum += h.sum;
  into.max = Math.max(into.max, h.max);
}
function pct(h, p) {
  if (!h || h.n === 0) return null;
  const want = Math.ceil(h.n * p);
  let seen = 0;
  for (let i = 0; i < N_BUCKETS; i++) {
    seen += h.c[i];
    if (seen >= want) return Math.min(valueOf(i), h.max);
  }
  return h.max;
}

// ---------------------------------------------------------------------------------------------------------------
// Worker: a share of the drivers and riders.
// ---------------------------------------------------------------------------------------------------------------
async function workerMain() {
  const { io } = await import('socket.io-client');
  const { Agent, request } = await import('undici');
  const { api, drivers: myDrivers, riders: myRiders, driverIndex: indexEntries, lastEmitBuffer, timing } = workerData;
  const lastEmit = new Float64Array(lastEmitBuffer);
  const driverIndex = new Map(indexEntries);
  // The throwaway server's Caddy uses its own certificate authority (`tls internal`), so certificates aren't checked.
  const agent = new Agent({ connections: 512, keepAliveTimeout: 60_000, pipelining: 1, connect: { rejectUnauthorized: false } });
  const CENTER = { lat: 11.0168, lng: 76.9658 };
  const KM_LAT = 1 / 110.574;
  const KM_LNG = 1 / (111.32 * Math.cos((CENTER.lat * Math.PI) / 180));
  const RIDE_OTP = '1234';
  let stopping = false;

  let hist = {};
  let count = {};
  const rec = (k, ms) => addTo((hist[k] ??= newHist()), ms);
  const inc = (k, n = 1) => (count[k] = (count[k] ?? 0) + n);

  const r6 = (x) => Math.round(x * 1e6) / 1e6;
  const around = (p, rKm) => {
    const a = Math.random() * 2 * Math.PI;
    const d = rKm * Math.sqrt(Math.random());
    return { lat: r6(p.lat + d * Math.sin(a) * KM_LAT), lng: r6(p.lng + d * Math.cos(a) * KM_LNG) };
  };
  const distKm = (a, b) => Math.hypot((a.lat - b.lat) / KM_LAT, (a.lng - b.lng) / KM_LNG);
  const lerp = (a, b, f) => ({ lat: a.lat + (b.lat - a.lat) * f, lng: a.lng + (b.lng - a.lng) * f });
  const dropFor = (pickup) => {
    for (;;) {
      const d = around(pickup, 8);
      const km = distKm(pickup, d);
      if (km >= 2 && distKm(CENTER, d) <= 15) return d;
    }
  };
  const ok = (s) => s >= 200 && s < 300;

  async function http(method, path, token, body, key) {
    const t0 = performance.now();
    try {
      const res = await request(api + path, {
        method,
        dispatcher: agent,
        headers: { authorization: `Bearer ${token}`, ...(body ? { 'content-type': 'application/json' } : {}) },
        body: body ? JSON.stringify(body) : undefined,
        headersTimeout: 10_000,
        bodyTimeout: 10_000,
      });
      const text = await res.body.text();
      const ms = performance.now() - t0;
      rec(`http ${key}`, ms);
      rec('http *', ms);
      inc(`req ${key}`);
      inc('req *');
      if (res.statusCode >= 500) {
        inc(`5xx ${key}`);
        inc('err *');
      } else if (res.statusCode >= 400) inc(`4xx ${res.statusCode} ${key}`);
      let json = null;
      try {
        json = text ? JSON.parse(text) : null;
      } catch {
        // Not JSON (204, plain text).
      }
      return { status: res.statusCode, json };
    } catch (e) {
      inc(`req ${key}`);
      inc('req *');
      inc(`neterr ${key}`);
      inc('err *');
      return { status: 0, json: null, error: e };
    }
  }

  function connect(token, kind) {
    const socket = io(`${api}/rt`, {
      transports: ['websocket'],
      auth: { token },
      forceNew: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 15_000,
      rejectUnauthorized: false,
    });
    const t0 = performance.now();
    return new Promise((resolve) => {
      let done = false;
      socket.once('connect', () => {
        rec(`socket connect ${kind}`, performance.now() - t0);
        inc(`sockets ${kind}`);
        done = true;
        resolve(socket);
      });
      socket.on('connect_error', () => {
        inc(`socket connect_error ${kind}`);
        if (!done) {
          done = true;
          resolve(socket);
        }
      });
      socket.on('disconnect', (reason) => {
        if (!stopping) inc(`socket disconnect ${kind} ${reason}`);
      });
    });
  }

  class Driver {
    constructor(u, gidx) {
      this.id = u.id;
      this.token = u.token;
      this.kind = u.kind;
      this.gidx = gidx;
      this.pos = around(CENTER, 8);
      this.state = 'off';
      this.trip = null;
      this.path = null;
      this.timers = new Set();
    }
    later(ms, fn) {
      const t = setTimeout(() => {
        this.timers.delete(t);
        if (!stopping) fn();
      }, ms);
      this.timers.add(t);
    }
    async start() {
      this.state = 'starting';
      this.socket = await connect(this.token, 'driver');
      this.socket.on('trip.offer', (p) => this.onOffer(p));
      this.socket.on('trip.updated', (t) => this.onUpdate(t));
      const r = await http('POST', '/v1/drivers/me/online', this.token, this.pos, 'POST /drivers/me/online');
      if (!ok(r.status)) inc('driver online refused');
      this.state = 'idle';
      this.later(Math.random() * 5000, () => {
        this.tick();
        this.gps = setInterval(() => this.tick(), 5000);
      });
      this.later(Math.random() * 120_000, () => {
        this.demand();
        this.demandTimer = setInterval(() => this.demand(), 120_000);
      });
    }
    stop() {
      for (const t of this.timers) clearTimeout(t);
      clearInterval(this.gps);
      clearInterval(this.demandTimer);
      this.socket?.close();
    }
    demand() {
      void http('GET', '/v1/demand/hotspots', this.token, null, 'GET /demand/hotspots');
    }
    tick() {
      if (this.path) {
        const f = Math.min(1, (Date.now() - this.path.t0) / this.path.ms);
        this.pos = lerp(this.path.from, this.path.to, f);
      } else if (this.state === 'idle') {
        this.pos = { lat: this.pos.lat + (Math.random() - 0.5) * 0.0004, lng: this.pos.lng + (Math.random() - 0.5) * 0.0004 };
      }
      this.emitFix();
    }
    emitFix() {
      if (!this.socket?.connected) return;
      const now = Date.now();
      this.socket.emit('driver:location', { lat: r6(this.pos.lat), lng: r6(this.pos.lng), ts: now, acc: 8, spd: this.path ? 8 : 0 });
      lastEmit[this.gidx] = now;
      inc('gps fixes');
    }
    onOffer(p) {
      inc('offers received');
      const trip = p?.trip;
      if (!trip || this.state !== 'idle') return;
      this.state = 'offered';
      this.later((2 + Math.random() * 2) * 1000, async () => {
        const r = await http('POST', `/v1/trips/${trip.id}/accept`, this.token, {}, 'POST /trips/:id/accept');
        if (this.state !== 'offered') return;
        if (!ok(r.status)) {
          inc('accepts lost');
          this.state = 'idle';
          return;
        }
        inc('accepts won');
        this.trip = trip;
        this.state = 'pickup';
        this.drive({ lat: trip.pickupLat, lng: trip.pickupLng }, timing.pickupSec * 1000, () => this.arrive());
      });
    }
    drive(to, ms, then) {
      this.path = { from: { ...this.pos }, to, t0: Date.now(), ms };
      this.later(ms, () => {
        this.path = null;
        this.pos = to;
        this.emitFix();
        this.later(1000, then);
      });
    }
    async step(path, body, key) {
      if (!this.trip) return false;
      const r = await http('POST', `/v1/trips/${this.trip.id}/${path}`, this.token, body, key);
      if (ok(r.status)) return true;
      inc(`trip step failed ${key} ${r.status}`);
      this.free();
      return false;
    }
    async arrive() {
      if (this.state !== 'pickup') return;
      if (!(await this.step('arrived', {}, 'POST /trips/:id/arrived'))) return;
      this.later(timing.waitSec * 1000, () => this.begin());
    }
    async begin() {
      if (this.state !== 'pickup') return;
      if (!(await this.step('start', { otp: RIDE_OTP }, 'POST /trips/:id/start')) || !this.trip) return;
      this.state = 'ride';
      this.drive({ lat: this.trip.dropLat, lng: this.trip.dropLng }, timing.rideSec * 1000, () => this.finish());
    }
    async finish() {
      if (this.state !== 'ride') return;
      if (!(await this.step('complete', { lat: this.pos.lat, lng: this.pos.lng }, 'POST /trips/:id/complete'))) return;
      inc('trips completed');
      this.free();
    }
    free() {
      this.trip = null;
      this.path = null;
      this.state = 'idle';
    }
    onUpdate(t) {
      if (this.trip && t?.id === this.trip.id && t.status === 'CANCELLED') {
        inc('driver saw cancel');
        this.free();
      }
    }
  }

  class Rider {
    constructor(u) {
      this.id = u.id;
      this.token = u.token;
      this.home = around(CENTER, 7);
      this.state = 'off';
      this.trip = null;
    }
    async start() {
      this.state = 'starting';
      this.socket = await connect(this.token, 'rider');
      this.socket.on('trip.updated', (t) => this.onUpdate(t));
      this.socket.on('trip.no_drivers', (p) => this.onNoDrivers(p));
      this.socket.on('trip.location', (p) => this.onLocation(p));
      this.state = 'home';
      this.homeTimer = setTimeout(() => {
        this.nearby();
        this.homeTimer = setInterval(() => this.nearby(), 15_000);
      }, Math.random() * 15_000);
    }
    stop() {
      clearTimeout(this.homeTimer);
      clearInterval(this.homeTimer);
      this.end();
      this.socket?.close();
    }
    nearby() {
      if (this.state !== 'home' || stopping) return;
      void http('GET', `/v1/drivers/nearby?lat=${this.home.lat}&lng=${this.home.lng}`, this.token, null, 'GET /drivers/nearby');
    }
    async book(kind) {
      this.state = 'booking';
      const pickup = around(this.home, 0.3);
      const drop = dropFor(pickup);
      await http('POST', '/v1/fares/quote', this.token, { pickup, drop }, 'POST /fares/quote');
      const r = await http('POST', '/v1/trips', this.token, { kind: 'RIDE', vehicleKind: kind, pickup: { ...pickup, name: 'Load pickup' }, drop: { ...drop, name: 'Load drop' } }, 'POST /trips');
      if (!ok(r.status) || !r.json?.id) {
        inc(`bookings refused ${r.status}`);
        this.state = 'home';
        return;
      }
      inc('bookings');
      this.trip = r.json;
      this.t0 = Date.now();
      this.state = 'searching';
      this.socket.emit('trip:join', { tripId: this.trip.id });
      this.alt = setInterval(() => {
        if (this.state === 'searching') void http('GET', `/v1/trips/${this.trip.id}/alternatives`, this.token, null, 'GET /trips/:id/alternatives');
      }, 10_000);
      this.giveUpTimer = setTimeout(() => this.giveUp(), timing.searchTimeoutSec * 1000);
    }
    onUpdate(t) {
      if (!this.trip || t?.id !== this.trip.id) return;
      if (this.state === 'searching' && ['DRIVER_ASSIGNED', 'DRIVER_ARRIVED', 'IN_PROGRESS'].includes(t.status)) {
        rec('dispatch book→assigned', Date.now() - this.t0);
        inc('bookings matched');
        this.driverIdx = driverIndex.get(t.driverId);
        this.state = 'ontrip';
        clearInterval(this.alt);
        clearTimeout(this.giveUpTimer);
      } else if (t.status === 'COMPLETED') {
        inc('rides completed (rider)');
        void http('POST', `/v1/trips/${t.id}/rate`, this.token, { rating: 5 }, 'POST /trips/:id/rate');
        this.end();
      } else if (t.status === 'CANCELLED' || t.status === 'NO_DRIVERS') {
        inc(this.state === 'searching' ? 'bookings no driver' : 'rides cancelled');
        this.end();
      }
    }
    onNoDrivers(p) {
      if (this.trip && p?.tripId === this.trip.id && this.state === 'searching') {
        inc('bookings no driver');
        this.end();
      }
    }
    onLocation(p) {
      if (this.state !== 'ontrip' || p?.tripId !== this.trip?.id || this.driverIdx == null) return;
      const sent = lastEmit[this.driverIdx];
      if (sent > 0) {
        const ms = Date.now() - sent;
        if (ms >= 0 && ms < 5000) rec('gps driver→rider', ms);
      }
    }
    async giveUp() {
      if (this.state !== 'searching') return;
      inc('bookings timed out');
      const id = this.trip.id;
      this.end();
      await http('POST', `/v1/trips/${id}/cancel`, this.token, {}, 'POST /trips/:id/cancel');
    }
    end() {
      clearInterval(this.alt);
      clearTimeout(this.giveUpTimer);
      this.trip = null;
      this.driverIdx = null;
      if (this.state !== 'off') this.state = 'home';
    }
  }

  // A bug in this script must not kill the thread mid-run: count it and carry on.
  process.on('unhandledRejection', (e) => {
    inc('script error');
    if ((count['script error'] ?? 0) <= 3) console.error('script error:', e);
  });
  const drivers = myDrivers.map((u) => new Driver(u, u.gidx));
  const riders = myRiders.map((u) => new Rider(u));
  let activeDrivers = 0;
  let activeRiders = 0;
  let bookingsPerSec = 0;
  let bookingTimer = null;
  const kinds = [...new Set(myDrivers.map((d) => d.kind))];
  const kindWeights = kinds.map((k) => myDrivers.filter((d) => d.kind === k).length);
  const pickKind = () => {
    let x = Math.random() * kindWeights.reduce((a, b) => a + b, 0);
    for (let i = 0; i < kinds.length; i++) if ((x -= kindWeights[i]) < 0) return kinds[i];
    return kinds[0];
  };

  function scheduleBooking() {
    clearTimeout(bookingTimer);
    if (bookingsPerSec <= 0 || stopping) return;
    bookingTimer = setTimeout(() => {
      const idle = [];
      for (let tries = 0; tries < 30 && idle.length === 0; tries++) {
        const r = riders[Math.floor(Math.random() * activeRiders)];
        if (r?.state === 'home') idle.push(r);
      }
      if (idle.length) void idle[0].book(pickKind());
      else inc('bookings skipped (no idle rider)');
      scheduleBooking();
    }, (-Math.log(1 - Math.random()) / bookingsPerSec) * 1000);
  }

  function rampTo(list, from, to, rampMs) {
    const n = to - from;
    for (let i = 0; i < n; i++) setTimeout(() => !stopping && void list[from + i].start(), (i * rampMs) / Math.max(1, n));
  }

  function snapshot() {
    const s = {};
    for (const d of drivers) if (d.state !== 'off') s[`driver ${d.state}`] = (s[`driver ${d.state}`] ?? 0) + 1;
    for (const r of riders) if (r.state !== 'off') s[`rider ${r.state}`] = (s[`rider ${r.state}`] ?? 0) + 1;
    s['sockets connected'] = [...drivers, ...riders].filter((x) => x.socket?.connected).length;
    return s;
  }

  parentPort.on('message', (msg) => {
    if (msg.type === 'step') {
      const nd = Math.min(msg.drivers, drivers.length);
      const nr = Math.min(msg.riders, riders.length);
      if (nd > activeDrivers) rampTo(drivers, activeDrivers, nd, msg.rampMs);
      if (nr > activeRiders) rampTo(riders, activeRiders, nr, msg.rampMs);
      activeDrivers = Math.max(activeDrivers, nd);
      activeRiders = Math.max(activeRiders, nr);
      bookingsPerSec = msg.bookingsPerSec;
      setTimeout(scheduleBooking, msg.rampMs);
    } else if (msg.type === 'flush') {
      parentPort.postMessage({ type: 'metrics', hist, count, state: snapshot() });
      hist = {};
      count = {};
    } else if (msg.type === 'stop') {
      stopping = true;
      clearTimeout(bookingTimer);
      for (const x of [...drivers, ...riders]) x.stop?.();
      setTimeout(() => parentPort.postMessage({ type: 'stopped' }), 500);
    }
  });
  parentPort.postMessage({ type: 'ready' });
}

// ---------------------------------------------------------------------------------------------------------------
// Main: plan, workers, server stats, results.
// ---------------------------------------------------------------------------------------------------------------
/** A step passes when all of these hold (errors = 5xx, timeouts and network errors). */
const SLO = { httpP95Ms: 500, httpP99Ms: 1500, errorRate: 0.01, gpsP95Ms: 1000, matchRate: 0.95, dispatchP95Ms: 20_000, generatorCpu: 0.85 };

async function main() {
  const { values } = parseArgs({
    options: {
      api: { type: 'string' },
      users: { type: 'string', default: 'lt-users.json' },
      plan: { type: 'string' },
      workers: { type: 'string', default: String(cpus().length) },
      stats: { type: 'string', default: '' },
      out: { type: 'string', default: 'results.json' },
      'keep-going': { type: 'boolean', default: false },
    },
  });
  if (!values.api || !values.plan) throw new Error('Usage: node run.mjs --api http://host:3000 --plan plans/x.json [--users lt-users.json] [--stats "cmd"] [--out results.json]');
  const plan = JSON.parse(readFileSync(values.plan, 'utf8'));
  const users = JSON.parse(readFileSync(values.users, 'utf8'));
  const W = Number(values.workers);
  // The seed lists drivers by vehicle kind and steps switch on the first N: shuffle (seeded, so runs repeat) so every
  // step has the same mix of bikes, autos and cabs.
  let seed = 42;
  const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const shuffled = [...users.drivers];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const drivers = shuffled.map((d, gidx) => ({ ...d, gidx }));
  const lastEmitBuffer = new SharedArrayBuffer(8 * drivers.length);
  const driverIndex = drivers.map((d) => [d.id, d.gidx]);
  const timing = { pickupSec: 60, waitSec: 10, rideSec: 180, searchTimeoutSec: 60, ...plan.timing };

  const workers = [];
  const pending = new Map();
  for (let w = 0; w < W; w++) {
    const worker = new Worker(fileURLToPath(import.meta.url), {
      workerData: {
        api: values.api.replace(/\/+$/, ''),
        drivers: drivers.filter((_, i) => i % W === w),
        riders: users.riders.filter((_, i) => i % W === w),
        driverIndex,
        lastEmitBuffer,
        timing,
      },
    });
    worker.on('error', (e) => console.error(`worker ${w}:`, e));
    worker.on('message', (m) => pending.get(worker)?.(m));
    workers.push(worker);
  }
  const ask = (worker, msg, wantType) =>
    new Promise((resolve) => {
      pending.set(worker, (m) => {
        if (m.type === wantType) {
          pending.delete(worker);
          resolve(m);
        }
      });
      if (msg) worker.postMessage(msg);
    });
  await Promise.all(workers.map((w) => ask(w, null, 'ready')));
  console.log(`${W} workers ready: ${drivers.length} drivers, ${users.riders.length} riders available`);

  // Server stats (docker stats + free), sampled every 5 s by the --stats command.
  let statSamples = [];
  let statsBusy = false;
  const statsTimer = values.stats
    ? setInterval(() => {
        if (statsBusy) return;
        statsBusy = true;
        execFile('sh', ['-c', values.stats], { timeout: 15_000 }, (err, stdout) => {
          statsBusy = false;
          if (err) return;
          const s = { at: Date.now(), containers: {} };
          for (const line of stdout.split('\n')) {
            const c = line.match(/^(\S+)\s+([\d.]+)%\s+([\d.]+)(KiB|MiB|GiB)/);
            if (c) s.containers[c[1]] = { cpu: Number(c[2]), memMb: Number(c[3]) * { KiB: 1 / 1024, MiB: 1, GiB: 1024 }[c[4]] };
            const m = line.match(/^Mem:\s+(\d+)\s+(\d+)\s+\d+\s+\d+\s+\d+\s+(\d+)/);
            if (m) s.mem = { totalMb: Number(m[1]), usedMb: Number(m[2]), availableMb: Number(m[3]) };
            const r = line.match(/^RESTARTS\s+(\d+)\s+(\S+)/);
            if (r) s.api = { restarts: Number(r[1]), oomKilled: r[2] === 'true' };
            const l = line.match(/^LOAD\s+([\d.]+)/);
            if (l) s.load1 = Number(l[1]);
          }
          statSamples.push(s);
        });
      }, 5000)
    : null;

  // Generator CPU (this machine), to tell a saturated generator from a saturated server.
  const cpuTotals = () => cpus().reduce((a, c) => ({ idle: a.idle + c.times.idle, all: a.all + Object.values(c.times).reduce((x, y) => x + y, 0) }), { idle: 0, all: 0 });

  const results = [];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  async function collect() {
    const ms = await Promise.all(workers.map((w) => ask(w, { type: 'flush' }, 'metrics')));
    const hist = {};
    const count = {};
    const state = {};
    for (const m of ms) {
      for (const [k, h] of Object.entries(m.hist)) mergeHist((hist[k] ??= newHist()), h);
      for (const [k, n] of Object.entries(m.count)) count[k] = (count[k] ?? 0) + n;
      for (const [k, n] of Object.entries(m.state)) state[k] = (state[k] ?? 0) + n;
    }
    return { hist, count, state };
  }

  for (const step of plan.steps) {
    const rampMs = (step.rampSec ?? plan.rampSec ?? 60) * 1000;
    const settleMs = (step.settleSec ?? plan.settleSec ?? 30) * 1000;
    const holdMs = (step.holdSec ?? plan.holdSec ?? 120) * 1000;
    const riders = step.riders ?? Math.round(step.drivers * (plan.ridersPerDriver ?? 2));
    const bookingsPerMin = step.bookingsPerMin ?? 0;
    console.log(`\n▶ ${step.name ?? ''} drivers ${step.drivers}, riders ${riders}, bookings ${bookingsPerMin}/min: ramp ${rampMs / 1000}s, settle ${settleMs / 1000}s, measure ${holdMs / 1000}s`);
    workers.forEach((w, i) => {
      const share = (n) => Math.floor(n / W) + (i < n % W ? 1 : 0);
      w.postMessage({ type: 'step', drivers: share(step.drivers), riders: share(riders), bookingsPerSec: bookingsPerMin / 60 / W, rampMs });
    });
    await sleep(rampMs + settleMs);
    await collect(); // drop the ramp
    statSamples = [];
    const cpu0 = cpuTotals();
    const t0 = Date.now();
    const hist = {};
    const count = {};
    let state = {};
    while (Date.now() - t0 < holdMs) {
      await sleep(Math.min(10_000, holdMs - (Date.now() - t0)));
      const m = await collect();
      for (const [k, h] of Object.entries(m.hist)) mergeHist((hist[k] ??= newHist()), h);
      for (const [k, n] of Object.entries(m.count)) count[k] = (count[k] ?? 0) + n;
      state = m.state;
    }
    const secs = (Date.now() - t0) / 1000;
    const cpu1 = cpuTotals();
    const generatorCpu = 1 - (cpu1.idle - cpu0.idle) / (cpu1.all - cpu0.all);
    results.push(summarize({ step, riders, bookingsPerMin, secs, hist, count, state, statSamples: [...statSamples], generatorCpu }));
    const r = results.at(-1);
    printStep(r);
    writeFileSync(values.out, JSON.stringify({ slo: SLO, timing, plan, results }, null, 1));
    if (!r.pass && !values['keep-going']) {
      console.log('\n■ Step failed: stopping (use --keep-going to run every step).');
      break;
    }
  }

  clearInterval(statsTimer);
  await Promise.all(workers.map((w) => ask(w, { type: 'stop' }, 'stopped')));
  await Promise.all(workers.map((w) => w.terminate()));
  console.log(`\nResults in ${values.out}`);
  printTable(results);
}

function summarize({ step, riders, bookingsPerMin, secs, hist, count, state, statSamples, generatorCpu }) {
  const q = (h) => (h ? { n: h.n, p50: pct(h, 0.5), p95: pct(h, 0.95), p99: pct(h, 0.99), max: h.max } : null);
  const endpoints = {};
  for (const k of Object.keys(hist).filter((k) => k.startsWith('http ') && k !== 'http *').sort()) endpoints[k.slice(5)] = { ...q(hist[k]), perSec: hist[k].n / secs };
  const req = count['req *'] ?? 0;
  const errors = count['err *'] ?? 0;
  const matched = count['bookings matched'] ?? 0;
  const unmatched = (count['bookings no driver'] ?? 0) + (count['bookings timed out'] ?? 0);
  const server = {};
  for (const s of statSamples) {
    for (const [name, c] of Object.entries(s.containers)) {
      const x = (server[name] ??= { cpuSum: 0, cpuMax: 0, memMax: 0, n: 0 });
      x.cpuSum += c.cpu;
      x.cpuMax = Math.max(x.cpuMax, c.cpu);
      x.memMax = Math.max(x.memMax, c.memMb);
      x.n++;
    }
  }
  for (const x of Object.values(server)) x.cpuAvg = x.cpuSum / x.n;
  const memAvailMin = Math.min(...statSamples.filter((s) => s.mem).map((s) => s.mem.availableMb));
  const apiRestarts = statSamples.at(-1)?.api ?? null;
  const r = {
    name: step.name ?? '',
    drivers: step.drivers,
    riders,
    bookingsPerMin,
    secs,
    requestsPerSec: req / secs,
    errorRate: req ? errors / req : 0,
    http: q(hist['http *']),
    gps: q(hist['gps driver→rider']),
    dispatch: q(hist['dispatch book→assigned']),
    matchRate: matched + unmatched ? matched / (matched + unmatched) : null,
    fixesPerSec: (count['gps fixes'] ?? 0) / secs,
    endpoints,
    count,
    state,
    server,
    memAvailableMinMb: Number.isFinite(memAvailMin) ? memAvailMin : null,
    apiRestarts,
    generatorCpu,
  };
  const fails = [];
  if (r.http && r.http.p95 > SLO.httpP95Ms) fails.push(`HTTP p95 ${Math.round(r.http.p95)} ms > ${SLO.httpP95Ms}`);
  if (r.http && r.http.p99 > SLO.httpP99Ms) fails.push(`HTTP p99 ${Math.round(r.http.p99)} ms > ${SLO.httpP99Ms}`);
  if (r.errorRate > SLO.errorRate) fails.push(`errors ${(r.errorRate * 100).toFixed(2)}% > ${SLO.errorRate * 100}%`);
  if (r.gps && r.gps.p95 > SLO.gpsP95Ms) fails.push(`GPS p95 ${Math.round(r.gps.p95)} ms > ${SLO.gpsP95Ms}`);
  if (r.matchRate != null && r.matchRate < SLO.matchRate) fails.push(`matched ${(r.matchRate * 100).toFixed(1)}% < ${SLO.matchRate * 100}%`);
  if (r.dispatch && r.dispatch.p95 > SLO.dispatchP95Ms) fails.push(`dispatch p95 ${(r.dispatch.p95 / 1000).toFixed(1)} s > ${SLO.dispatchP95Ms / 1000}`);
  const dropped = Object.entries(count).filter(([k]) => k.startsWith('socket disconnect')).reduce((a, [, n]) => a + n, 0);
  if (dropped > 0.01 * (state['sockets connected'] ?? 1)) fails.push(`${dropped} sockets dropped`);
  if (apiRestarts?.oomKilled) fails.push('API out of memory');
  r.invalid = generatorCpu > SLO.generatorCpu ? `generator CPU ${(generatorCpu * 100).toFixed(0)}% (add a generator)` : null;
  r.fails = fails;
  r.pass = fails.length === 0;
  return r;
}

const f0 = (x) => (x == null ? '-' : Math.round(x).toLocaleString('en-IN'));
function printStep(r) {
  console.log(`  ${r.pass ? 'PASS' : 'FAIL'}${r.invalid ? ` (INVALID: ${r.invalid})` : ''}  ${f0(r.requestsPerSec)} req/s, ${f0(r.fixesPerSec)} fixes/s, sockets ${f0(r.state['sockets connected'])}`);
  if (r.http) console.log(`  HTTP p50/p95/p99 ${f0(r.http.p50)}/${f0(r.http.p95)}/${f0(r.http.p99)} ms, errors ${(r.errorRate * 100).toFixed(2)}%`);
  if (r.gps) console.log(`  GPS driver→rider p50/p95 ${f0(r.gps.p50)}/${f0(r.gps.p95)} ms (${r.gps.n} samples)`);
  if (r.dispatch) console.log(`  Dispatch book→assigned p50/p95 ${(r.dispatch.p50 / 1000).toFixed(1)}/${(r.dispatch.p95 / 1000).toFixed(1)} s, matched ${((r.matchRate ?? 0) * 100).toFixed(1)}%`);
  for (const [k, e] of Object.entries(r.endpoints)) console.log(`    ${k.padEnd(32)} ${e.perSec.toFixed(1).padStart(7)}/s  p50 ${f0(e.p50).padStart(5)}  p95 ${f0(e.p95).padStart(5)}  p99 ${f0(e.p99).padStart(5)} ms`);
  for (const [name, s] of Object.entries(r.server)) console.log(`    server ${name.padEnd(24)} CPU avg ${s.cpuAvg.toFixed(0)}% max ${s.cpuMax.toFixed(0)}%  mem max ${f0(s.memMax)} MB`);
  if (r.memAvailableMinMb != null) console.log(`    server RAM available (min) ${f0(r.memAvailableMinMb)} MB`);
  const odd = Object.entries(r.count).filter(([k]) => /^(4xx|5xx|neterr|socket connect_error|socket disconnect|trip step failed|bookings refused|driver online refused)/.test(k));
  if (odd.length) console.log(`    ${odd.map(([k, n]) => `${k}: ${n}`).join(', ')}`);
  console.log(`    generator CPU ${(r.generatorCpu * 100).toFixed(0)}%; ${JSON.stringify(r.state)}`);
  if (r.fails.length) console.log(`  ✗ ${r.fails.join('; ')}`);
}

function printTable(results) {
  console.log('\n| Step | Drivers | Riders | Bookings/min | Req/s | HTTP p95 | GPS p95 | Dispatch p95 | Matched | API CPU | RAM free | Result |');
  console.log('|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const r of results) {
    const apiCpu = Object.entries(r.server).find(([n]) => n.includes('api'))?.[1];
    console.log(
      `| ${r.name} | ${f0(r.drivers)} | ${f0(r.riders)} | ${f0(r.bookingsPerMin)} | ${f0(r.requestsPerSec)} | ${f0(r.http?.p95)} ms | ${r.gps ? `${f0(r.gps.p95)} ms` : '-'} | ${r.dispatch ? `${(r.dispatch.p95 / 1000).toFixed(1)} s` : '-'} | ${r.matchRate == null ? '-' : `${(r.matchRate * 100).toFixed(0)}%`} | ${apiCpu ? `${apiCpu.cpuAvg.toFixed(0)}%` : '-'} | ${r.memAvailableMinMb == null ? '-' : `${f0(r.memAvailableMinMb)} MB`} | ${r.pass ? 'pass' : 'FAIL'}${r.invalid ? ' (generator busy)' : ''} |`,
    );
  }
}

if (isMainThread) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
} else {
  workerMain().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}

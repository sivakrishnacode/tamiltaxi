# Load test

Simulated driver and rider apps against a **throwaway copy** of the stack, to find how much one server takes.
Never point it at staging or production: it seeds thousands of accounts and books thousands of rides.

Results and what they mean: [docs/tech-docs/using.tech.md §9b](../../docs/tech-docs/using.tech.md) (Capacity) and
[docs/COST_AND_SCALING.md §7](../../docs/COST_AND_SCALING.md).

## What it simulates

- **Driver app:** a Socket.IO connection, `POST /drivers/me/online`, a GPS fix every 5 s (`driver:location`), the
  demand map every 2 min; on `trip.offer` it accepts after 2–4 s, drives to the pickup, arrives, starts with the
  rider's OTP, drives to the drop and completes.
- **Rider app:** a Socket.IO connection, nearby vehicles every 15 s on Home; to book: quote, book, join the trip room,
  alternatives every 10 s while searching, live locations on the trip, a rating at the end.

A plan (`plans/*.json`) is a list of steps: drivers online, riders with the app open, bookings a minute. Each step
ramps up, settles, then measures. A step passes when HTTP p95 ≤ 500 ms, p99 ≤ 1.5 s, errors (5xx, timeouts,
network) ≤ 1%, GPS driver → rider p95 ≤ 1 s, ≥ 95% of bookings get a driver with p95 ≤ 20 s, and sockets stay up
(`SLO` in `run.mjs`). The run stops at the first failing step unless `--keep-going`.

| Plan | What it finds |
|---|---|
| `smoke.json` | The script and server work end to end (a minute, 30 drivers) |
| `connections.json` | How many open apps one server holds (2 riders per driver, no bookings) |
| `connections-fine.json` | Finer steps around that limit |
| `drivers-only.json` | GPS alone, to split the cost between drivers and riders |
| `bookings.json` | How many bookings a minute dispatch and the trip flow take on top of 1,000 drivers |

## Running it on AWS (about ₹10 an hour)

1. **Two instances** in the staging VPC and subnet, in their own security group (SSH from your IP, all traffic
   inside the group): the **target**, the same type and AMI as staging (t3.small, CPU credits unlimited), and a
   **generator** (c7i-flex.large). Install Docker on both and Node 24 on the generator. Tag them so they are easy to
   find and delete.
2. **Images:** build `apps/api` and `apps/admin` on the generator from `git archive HEAD` (no 1.4 GB upload) and
   `docker save | ssh target docker load` over the private network.
3. **Stack on the target:** the repo's `docker-compose.yml` with the `https` profile, as on staging, but a Caddyfile
   with `local_certs` (no Let's Encrypt), `API_HOST=lt-api.test`, a random `JWT_SECRET` and no Google Maps key (no
   paid calls: the API falls back to local data). `stats.sh` prints `docker stats`, `free -m` and the API's restart
   count; the runner samples it every 5 s.
4. **Accounts:** copy `seed.ts` into the API container and run it (see its header); it writes the tokens file.
5. **Generator:** `npm install` here, add `<target private IP> lt-api.test` to `/etc/hosts`, then
   `node run.mjs --api https://lt-api.test --plan plans/smoke.json --users lt-users.json --stats "ssh … sh stats.sh"`,
   or `run-all.sh` for several plans with a clean restart before each.
6. **Delete everything** afterwards: both instances (their disks go with them) and the security group.

## Reading the output

Each step prints requests a second, latency per endpoint, GPS driver → rider delay, booking → driver assigned time and
match rate, each container's CPU (100% = one core) and memory, and the server's free RAM. `results-<plan>.json` has
everything. If the generator's CPU passes 85% the step is marked invalid: add a generator rather than trust it.

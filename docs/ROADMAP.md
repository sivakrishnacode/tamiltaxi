# Roadmap

Planned work, grouped by milestone. GitHub mirrors this file (`scripts/sync_github.py`, run by
`.github/workflows/github-sync.yml` on every push to `main` that changes it): each `##` section is a
[milestone](https://github.com/Tamil-Taxi/tamiltaxi-v1/milestones) (except **Backlog**), each `###` item an
[issue](https://github.com/Tamil-Taxi/tamiltaxi-v1/issues), shown on the "Tamil Taxi roadmap" project board. How to
use it: [GITHUB.md](GITHUB.md).

**Item format:** `### Title`, then one line `Issue: #N · Labels: a, b · Status: done` (`Issue` once it exists,
`Status: done` to close it), then the issue text. The text is written to GitHub only when the issue is created; after
that, tick checklists and discuss on GitHub. Title, milestone, labels and done follow this file. The repo is public:
no security gaps, keys or business plans here (see `SECURITY.md` and the git-ignored `docs/private/`).

---

## Rider 0.1.1

> The next Tamil Taxi (rider) upload to Google Play

### Ship Tamil Taxi (rider) 0.1.1 to Google Play

Issue: #1 · Labels: rider, release

The next rider upload. What goes in it is listed under **Tamil Taxi (rider) › Next release** in
[RELEASES.md](RELEASES.md).

- [x] Raise `version:` in `apps/passenger/pubspec.yaml` to `0.1.1+2`
- [x] Build the bundle: `cd apps/passenger && ../../scripts/flutter.sh build appbundle` (upload key)
- [x] Upload it to Production (India) with the release notes in RELEASES.md (in review 2 Nov 2026)
- [x] In RELEASES.md, turn "Next release" into the 0.1.1 entry with its `Release:` line

---

## Driver 0.1.1

> The next Tamil Taxi Driver upload to Google Play

### Ship Tamil Taxi Driver 0.1.1 to Google Play

Issue: #2 · Labels: driver, release

The next driver upload. What goes in it is listed under **Tamil Taxi Driver › Next release** in
[RELEASES.md](RELEASES.md).

- [x] Raise `version:` in `apps/driver/pubspec.yaml` to `0.1.1+2`
- [x] Build the bundle: `cd apps/driver && ../../scripts/flutter.sh build appbundle` (upload key)
- [x] Upload it to Production (India) with the release notes in RELEASES.md, in review 2 Nov 2026 (new
  `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` permission: our reason is in play-store/driver.md, "Other permissions")
- [ ] Try D-03c on a Play install: every row asks, ticks once allowed, Continue opens only when all five are
- [x] In RELEASES.md, turn "Next release" into the 0.1.1 entry with its `Release:` line

---

## Rider 0.1.2

> The next Tamil Taxi (rider) upload to Google Play

### Ship Tamil Taxi (rider) 0.1.2 to Google Play

Labels: rider, release

What goes in it is listed under **Tamil Taxi (rider) › 0.1.2** in [RELEASES.md](RELEASES.md): no identity check,
the map fix and the new API address.

- [x] Raise `version:` in `apps/passenger/pubspec.yaml` to `0.1.2+3`
- [x] Build the bundle: `cd apps/passenger && ../../scripts/flutter.sh build appbundle` (upload key)
- [ ] Take the Verified-badge line out of the store description and update the Data safety form
- [x] Upload it to Production (India) with the release notes in RELEASES.md (live 4 Nov 2026)
- [x] Pause the Closed testing (Alpha) track so former testers get production (4 Nov 2026)
- [x] In RELEASES.md, turn "Next release" into the 0.1.2 entry with its `Release:` line

---

## Driver 0.1.2

> The next Tamil Taxi Driver upload to Google Play

### Ship Tamil Taxi Driver 0.1.2 to Google Play

Labels: driver, release

What goes in it is listed under **Tamil Taxi Driver › 0.1.2** in [RELEASES.md](RELEASES.md): the identity check by
hand only, no daily selfie, the zones on the Home map and the slimmer Home panel.

- [x] Raise `version:` in `apps/driver/pubspec.yaml` to `0.1.2+4` (code 3 was uploaded with a device-support loss)
- [x] Build the bundle: `cd apps/driver && ../../scripts/flutter.sh build appbundle` (upload key)
- [ ] Update the Data safety form (no ID-check scans or selfie, no microphone)
- [x] Upload it to Production (India) with the release notes in RELEASES.md (live 4 Nov 2026, code 4)
- [ ] On a Play install: register by hand (licence, Aadhaar, profile photo), see the zones on Home and tap one
- [x] In RELEASES.md, turn "Next release" into the 0.1.2 entry with its `Release:` line

---

## Driver 0.1.3

> The next Tamil Taxi Driver upload to Google Play

### Ship Tamil Taxi Driver 0.1.3 to Google Play

Labels: driver, release

What goes in it is listed under **Tamil Taxi Driver › 0.1.3** in [RELEASES.md](RELEASES.md): the Meter, the app
before approval, the city at sign-up, the Surge and High demand chips, the cleaner Home map and Google Play's review
sheet.

- [x] Raise `version:` in `apps/driver/pubspec.yaml` to `0.1.3+5` (and `kDriverAppVersion`)
- [x] Build the bundle: `cd apps/driver && ../../scripts/flutter.sh build appbundle` (upload key)
- [ ] Upload it to Production (India) with the release notes in RELEASES.md
- [ ] Upload the new store screenshots in `docs/play-store/driver/`
- [ ] On a Play install: a Meter trip shows in Earnings; a new driver sees the verify banner on Home
- [x] In RELEASES.md, turn "Next release" into the 0.1.3 entry with its `Release:` line

---

## Rider 0.1.3

> The next Tamil Taxi (rider) upload to Google Play

### Ship Tamil Taxi (rider) 0.1.3 to Google Play

Issue: #26 · Labels: rider, release

What goes in it is listed under **Tamil Taxi (rider) › 0.1.3** in [RELEASES.md](RELEASES.md): Choose a ride like
Namma Yatri's, place search from the first letter with other towns offering outstation, popular places for new
riders, Google's own map look, same-day outstation round trips and the location prompt after sign-in.

- [x] Raise `version:` in `apps/passenger/pubspec.yaml` to `0.1.3+4` (and the Account version line)
- [x] Build the bundle: `cd apps/passenger && ../../scripts/flutter.sh build appbundle` (upload key)
- [x] Deploy the API it needs to staging first (place search from the first letter): `63888a0`, 14 Nov 2026
- [ ] Upload it to Production (India) with the release notes in RELEASES.md
- [ ] On a Play install: "Ooty" in Where are you going offers outstation; one letter searches after a pause; maps
  are not blank
- [ ] Retake the store screenshots that show Choose a ride or the map (both changed since 10 Nov)
- [x] In RELEASES.md, turn "Next release" into the 0.1.3 entry with its `Release:` line

---

## Driver 0.1.4

> The next Tamil Taxi Driver upload to Google Play

### Ship Tamil Taxi Driver 0.1.4 to Google Play

Issue: #27 · Labels: driver, release

What goes in it is listed under **Tamil Taxi Driver › 0.1.4** in [RELEASES.md](RELEASES.md): Google's own map look,
the darker trip route, the clean demand honeycomb, Add an area from the first letter and no plan screens.

- [x] Raise `version:` in `apps/driver/pubspec.yaml` to `0.1.4+6` (and `kDriverAppVersion`)
- [x] Build the bundle: `cd apps/driver && ../../scripts/flutter.sh build appbundle` (upload key)
- [ ] Upload it to Production (India) with the release notes in RELEASES.md (with 0.1.3's if 0.1.3 never went up)
- [ ] On a Play install: the Home map's demand hexes, a trip route, and Add an area from one letter
- [x] In RELEASES.md, turn "Next release" into the 0.1.4 entry with its `Release:` line

---

## Production launch

> Both apps on Google Play production in India, with launch-grade operations

### Google Play: 12 testers for 14 days, then apply for production

Issue: #3 · Labels: launch, release, rider, driver

A personal developer account can apply for production access only after a closed test with at least 12 testers
opted in for 14 days in a row.

- [x] Rider: 12+ testers opted in and kept for 14 days
- [x] Driver: 12+ testers opted in and kept for 14 days
- [x] Rider: production access granted (2 Nov 2026)
- [x] Driver: production access granted (by 2 Nov 2026)
- [x] Test data cleared from the server before launch: only admin accounts and config left (2 Nov 2026)
- [ ] Remove the cleared test drivers' uploaded files from storage
- [ ] Remove the Didit reference selfies left in storage (`kyc/`, their database rows were dropped 4 Nov 2026)
- [x] Production release, India only; record it in RELEASES.md (both apps live 3 Nov 2026)

### Domain tamiltaxi.co.in: website, app links and support email

Issue: #4 · Labels: launch, web, infra

- [ ] Website on the domain (the Play listings link to its privacy, terms and delete-account pages)
- [ ] Support email works
- [x] API and admin on the domain instead of sslip.io (4 Nov 2026: `api.` and `admin.tamiltaxi.co.in`)
- [ ] Update the Play listings and the apps' links
- [ ] Stop serving the sslip.io names once no one runs an app older than 0.1.2
- [ ] Count requests to the sslip.io name (Caddy access log for that host) to see who still runs 0.1.1
- [ ] A minimum app version in app-config with an "Update the app" screen in both apps, so old versions can be
  retired with a message instead of failing to connect (0.1.1 has no such check)

### Launch-grade operations: backups, uptime alerts, logs (SD-16)

Issue: #5 · Labels: launch, infra, api

- [x] Nightly `pg_dump` to S3 (`scripts/backup_db.sh`, live since 12 Dec 2026)
- [ ] An external uptime check with alerts (free tier)
- [ ] JSON logs shipped off the box (CloudWatch)
- [ ] A restore drill from a backup

### Retire the old AWS account

Labels: infra

Staging moved to a new AWS account on 12 Dec 2026 (record in `docs/tech-docs/using.tech.md` §9b). The old server is
stopped, not deleted, so it can be started again if something turns out to be missing.

- [ ] After 19 Dec 2026, if nothing needed it: terminate the old server and delete its disk, snapshots and images
- [ ] Empty and delete the old uploads bucket (its KYC files are in the new bucket)
- [ ] Close the old account once nothing else runs in it

### Sign-ins at a launch rush

Labels: launch, api, infra

Found 12 Dec 2026 while checking how a Coimbatore launch would go. Signing in is a small load for the server (one code
and one check per install, and a sign-in lasts a year), but these limits could turn real people away in a rush:

- [x] The pause on wrong codes (more than 50 across all phones in 10 min paused every sign-in for 10 min) scales with
  how many people are signing in: it also needs over half of all codes checked to be wrong (12 Dec 2026, staging: next deploy)
- [x] The per-IP limit on code requests (10 in 15 min) counted a mobile carrier's shared address (CGNAT) as one
  person: raised to 50 requests and 100 checks per 15 min, leaning on the per-phone limits (12 Dec 2026, staging: next deploy)
- [ ] IPv6 for the API (AAAA record, IPv6 on the instance) so Jio and Airtel phones arrive with their own addresses;
  check that Caddy still sees the real client address, or the per-IP limits lump everyone together
- [ ] Top up the SMS backup and set balance alerts for WATX and StartMessaging
- [ ] Plan staff time for identity checks: a driver can't go online until approved

### Check on real phones: camera, push, uploads

Issue: #6 · Labels: launch, rider, driver

- [ ] Camera: KYC document photos, delivery and ticket photos
- [ ] Push notifications on both apps (open, in the background, closed)
- [ ] Photo uploads reach storage and open in the admin

### WhatsApp code autofill for installs from Google Play

Issue: #7 · Labels: launch, rider, driver, infra

Needed again: login codes are on WhatsApp again since 9 Dec 2026 (they went by SMS 3–9 Dec).

The WATX templates need Play's signing hashes next to the debug ones (hashes in
[using.tech.md](tech-docs/using.tech.md), "WhatsApp autofill").

- [ ] Rider template: add the Play signing hashes
- [ ] Driver template: add the Play signing hashes
- [ ] Check on a Play install: the WhatsApp message shows "Autofill" and the code fills in

### Back up the Play upload keystore

Issue: #8 · Labels: launch, infra

Keep the upload keystore and its password in two safe places off the build laptop.

---

## Backlog

> Planned, no date yet

### City boundary on the admin maps: Map ID

Labels: admin, plan

The boundary layer shipped on 3 Nov 2026 and shows once the admin is built with a Map ID ("City boundary" in
`using.tech.md` 6b).

- [x] Owner: in Google Cloud (the admin browser key's project) paste `cloud-map-style.json` into a new map style (JSON
  tab), switch its Locality layer on, create a JavaScript vector Map ID with that style, and send the ID (3 Nov 2026:
  style `tamiltaxi-ui-map-layer`, Map ID `tamiltaxi-admin`)
- [x] Set `NEXT_PUBLIC_GOOGLE_MAP_ID` (local `.env.local`, root `.env` `GOOGLE_MAP_ID`), rebuild and deploy the admin,
  and check every city has a `placeId` and its outline (3 Nov 2026)
- [x] Owner: a second style (copy of `tamiltaxi-ui-map-layer`, JSON `cloud-map-style-no-places.json`, Locality on) and
  a second JavaScript vector Map ID with it, for the Places switch; then set `NEXT_PUBLIC_GOOGLE_MAP_ID_NO_PLACES`
  and deploy the admin (3 Nov 2026: style `tamiltaxi-ui-map-no-places`, Map ID `tamiltaxi-admin-no-places`)
- [ ] Neighbourhood names hidden below zoom 14 again, as with the built-in style: the cloud style editor refuses
  keyzooms on `visible`; try keyzooms on the label opacities (`textFillOpacity` / `textStrokeOpacity`)

### Website: Tamil version, the vision photo, download QR codes, admin logo

Labels: web, plan

Follow-ups to the 31 Oct 2026 home page redesign.

- [ ] Full Tamil version with an EN / தமிழ் switch; the Tamil copy checked by a native speaker before it ships
- [ ] Official photo of the Chief Minister in the Government's vision band: the owner supplies a photo we have the
  right to use (no State emblem, no AI likeness, no one else's watermark), then set `vision.photo` in
  `apps/web/src/lib/vision.ts`
- [ ] QR codes to the Play listings in "It's easier in the apps" once `site.onPlayStore` is true
- [ ] Admin panel on the Clean White logo too: it still has the one-line wordmark and the kolam favicon

### System-design backlog (SD-n)

Issue: #9 · Labels: plan, api

Each item, its trigger and the reasoning are in
[system-design-notes.md](https://github.com/Tamil-Taxi/tamiltaxi-v1/blob/main/docs/tech-docs/system-design-notes.md).
Tick an item here when its SD-n is marked Done there.

- [ ] SD-2 Faster `GET /drivers/nearby` (per-cell cache)
- [ ] SD-4 Order and dedupe pushes (`updatedAt` on trips and events)
- [ ] SD-6 Slower GPS while parked and free
- [ ] SD-7 One round trip per GPS fix
- [ ] SD-8 Second API process (Socket.IO Redis adapter)
- [ ] SD-9 Push nearby cars instead of polling
- [ ] SD-10 Kalman filter on positions
- [ ] SD-11 Server-side "Fireball" filter for location pushes
- [ ] SD-12 Edge or CDN servers
- [ ] SD-13 Price lock (quote id)
- [ ] SD-14 HTTP/2 and HTTP/3 for app calls
- [ ] SD-15 Location stream (Redis Stream)
- [ ] SD-17 Tell the driver who lost the race
- [ ] SD-20 Rider location at booking (live demand counts riders who are there)
- [ ] SD-21 Unusual-demand alerts in the admin
- [ ] SD-22 Rider–driver link signals
- [ ] SD-18 Reminder opt-out in the app
- [ ] SD-19 Campaigns per city
- [ ] SD-24 Zones as big as their city (5,000-hex zone cap)
- [ ] SD-25 Place search follows the phone into another city
- [ ] SD-26 Driver map only when it changed (ETag / 304)
- [ ] SD-28 Driver index in time buckets
- [ ] SD-29 Dispatch settings per city
- [ ] SD-30 Offer the next ride before the drop
- [ ] SD-31 Offer delivery receipts
- [ ] SD-32 GPS rates from the server
- [ ] SD-34 Less memory per open connection (Caddy)
- [ ] SD-35 Fail slowly under overload (load shedding, swap)

### Sign-in codes by SMS when the phone has no WhatsApp

Issue: #10 · Labels: plan, api, rider, driver

Login codes go only through WhatsApp today. A fallback SMS for phones without WhatsApp, kept cheap (sent only when
the rider asks for it).

Since 9 Dec 2026 the API sends the code by SMS when WATX refuses it, but WATX takes messages for numbers without
WhatsApp too (they just never arrive), so those phones still need a "Get the code by SMS" button on P-04 / D-03b
(and a way for `POST /auth/otp` to ask for SMS).

### Keep riders and drivers signed in: token renewal

Issue: #28 · Labels: plan, api, rider, driver

Since 9 Dec 2026 a sign-in in the apps lasts a year (`JWT_EXPIRES_IN`), then the app asks for a new code. To never
sign out someone who keeps using the app: the API hands out a fresh token when the one in use is a few weeks old (a
response header or a renew call) and the apps store it. Pair it with "sign out on every phone" for a lost phone.

### Sign-in screens and privacy text: codes on WhatsApp again

Issue: #29 · Labels: rider, driver, web

Since 9 Dec 2026 the API sends login codes on WhatsApp first (SMS only as the backup), like the installed rider
0.1.3 / driver 0.1.4. Main's next releases (rider 0.1.4, driver 0.1.5) still say "OTP by SMS" and only fill codes in
from SMS (`packages/tamiltaxi_sms_otp`). Before those uploads:

- [ ] P-03 / P-04 and D-03 / D-03b: "WhatsApp number" and "OTP on WhatsApp" again
- [ ] Bring back the WhatsApp autofill (`packages/tamiltaxi_whatsapp_otp`, in git before `d9f9446`); keep the SMS
  one too for the backup
- [ ] Privacy text (website and both apps' legal screens): name WATX for codes on WhatsApp next to StartMessaging

### Cost plan: self-hosted routing and the P-10 ETA change

Issue: #11 · Labels: plan, api, infra

The two planned cost changes in [COST_AND_SCALING.md](COST_AND_SCALING.md): the P-10 ETA change (§5) and self-hosted
OSRM routing (§6).

### Follow-ups to shipped features

Issue: #12 · Labels: plan, api, admin

- [ ] e2e: the driver-ranking test ("ranks equidistant drivers…") sometimes fails when it runs after the other test
  files (passes alone and on clean state); make it independent of the drivers and stats the earlier files leave
- [ ] GPS path: admin settings for the thresholds, snap-to-road for a nicer path, a per-driver mock-GPS count
- [ ] Cancellations: decide the fee policy (then show it before riders cancel), a way to waive a due, per-city
  thresholds, a pause appeal flow
- [ ] Dispatch ranking: per-city weights, an actual-pickup-distance term, drivers see their own acceptance rate
- [ ] SOS: a realtime admin channel instead of polling
- [ ] Landmarks: a phone check of P-09 / D-16 with real landmarks
- [ ] CI: APK build artifacts
- [ ] Document expiry: let a driver upload the renewed RC or insurance before the old one expires (the app offers
  Re-upload only once it is rejected)
- [ ] Zone rules in the apps: show a no-pickup-only zone as such in the rider app (the Play builds treat every
  no-service zone as stopping both), and a Surge now banner with its end time (driver map: zones, vehicle-only
  surges and a Surge now's end time are in driver 0.1.2)
- [ ] Pickup points: an entry or parking fee as its own fare line (the apps must show it, or the breakdown won't add
  up), the meeting spot on the rider's screens, and a first-come driver queue (drivers waiting inside get the next
  pickup there in turn, like airport queues)
- [ ] Decide whether zone surge may apply to autos at all (they charge the government fare; Surge now leaves them out
  by default, a surge zone with no vehicles picked still covers them)
- [ ] API errors: a body the parser rejects (malformed JSON, over 512 KB) comes back as a 500 and is logged as a
  server error; return its own 400 / 413 (the parser's errors carry `status`)
- [ ] Unfinished sign-ups (phone verified, no name, no trips; admin Riders › Sign-up filter): decide whether to
  delete them after about 30 days (less personal data kept; a returning person simply signs up again), or to create
  the account only once the name is entered (both apps and an API that still serves the installed versions)

### Cab and 3-wheeler fares next to the government auto fare

Labels: plan, api

Since 1 Nov 2026 autos charge the Tamil Nadu government fare (₹50 for 1.8 km, then ₹25 a km). Two tiers now look
odd beside it: beyond about 9 km an Auto costs more than a Mini (₹15 a km plus time), and beyond about 5.5 km a
Parcel on Auto (100 kg) costs more than the goods 3-wheeler (500 kg, ₹15 a km). Decide whether to raise Mini, Sedan,
SUV and the 3-wheeler, or leave them cheaper on long trips. Rates: `fare-rules.ts` and `seed.dart` (per city in
City › Fares).

### Truck drivers' work now that trucks carry no parcels in town

Labels: plan, driver, api

Since 18 Oct 2026 trucks get no parcels in town (like Porter): their work is Packers & Movers and goods to another
town. Packers & Movers is off by default for every goods vehicle (movers need helpers), so a new truck driver only
gets goods to another town until they switch it on in Services. Decide: Packers & Movers on by default for trucks,
or tell truck drivers at sign-up (D-04 / D-05) what they will get.

### Packers & Movers step 3 and review in the new style

Labels: plan, rider · Status: done

PH-01 and PH-02 were redesigned on 18 Oct 2026. PH-03 (Day & extras) still has rows that run off the screen edge
(the day cards and the vehicle cards scroll sideways, so "Wed 21" and "Pickup" are cut), and PH-04 says "Pickup"
where the new steps say "Pickup truck". Bring both in line with PH-01 / PH-02.

### WhatsApp welcomes: privacy policy line and Tamil templates

Labels: plan, web, api · Status: done

Not needed: the WhatsApp welcomes were removed with WATX on 3 Dec 2026.

- [ ] Before switching a welcome on: the privacy policy (`apps/web/src/lib/legal.ts`) says WATX sends sign-in codes
  only; add that it also sends account messages (welcome, driver approval) on WhatsApp
- [ ] Tamil versions of the three welcome templates (WATX language `ta`), sent by the app language once the API knows it

### Meter trips in admin

Labels: plan, admin, api

Since 10 Nov 2026 the driver app's meter (D-42) sends each trip to the API (`MeterTrip`: km, minutes, fare, vehicle,
where it started) and it counts in the driver's Earnings. Admin doesn't show them yet: add the count and fares to the
driver page and the city overview, so street pickups taken off the app can be counted.

### Admin ideas from Namma Yatri's dashboard

Issue: #30 · Labels: plan, admin, api

Read from Namma Yatri's open-source dashboard API specs on 11 Dec 2026 (ideas only: their code is AGPL-3.0); the
comparison is in [system-design-notes.md](tech-docs/system-design-notes.md) (11 Dec 2026). Build first:

- [x] Who got this ride: store each offer and its answer (driver, rank, distance, sent; accepted, declined, no answer
  or skipped and why) and the radius widenings; show them on the trip page and link them from Missed rides (the
  server half of SD-31, no app release). **Done (11 Dec 2026)** on the trip page, without the rank and the Missed
  rides link (below)
- [x] Offer a ride by hand: drivers near a searching or scheduled trip's pickup (distance, free / on a trip /
  offline, last fix) with "Offer this ride", which puts that driver first in line; an ops note on the trip.
  **Done (11 Dec 2026):** the driver gets the request at once (not first in line) and the log names who sent it
- [ ] Who got this ride, next: each offer's rank in the queue, and a link from each Missed rides row to the trip's
  log
- [ ] Test ride request: a ride card marked TEST (sound, full screen, can't be accepted, "Got it") sent to one driver
  from the admin, showing sent, reached, shown and tapped (driver app, with SD-31's receipts)
- [x] SOS: the trip's live tracking link on each open SOS (copy, WhatsApp) and a "Handed to" record (112, the police
  station, a family contact) with a note. **Done (11 Dec 2026)**
- [ ] Change a user's phone number: owners only, with a reason, refused for a number already in use, a notice to the
  phones still signed in, audit-logged

Build when the trigger comes:

- [ ] Booking funnel and surge share on the city page (prices seen → booked → driver found → completed; share of
  prices surged, average multiplier) from per-city quote counters: around 50 bookings a day, or a second city
- [ ] A rider's recent prices (the last 10 quotes for 24 h, with the fare lines and the surge that applied) on the
  rider page: the first complaint about a price that was never booked
- [ ] Fares and settings: show the change and sample fares before saving; later, a city admin's fare change waits for
  an owner's OK
- [ ] Surge in shadow mode: worked out and counted but not charged, then Go live: before demand surge in a new city
  or a higher `maxMultiplier`
- [ ] Support playbooks at `/help` in the admin (SOS, lost item, fare dispute, a driver who gets no rides): when the
  first support person joins

### Move the apps to Flutter 3.50

Issue: #31 · Labels: plan, rider, driver

From 4 Nov 2026 CI took the newest stable Flutter (3.50.3), and widget tests in `tamiltaxi_ui` and both apps failed
with "An animation is still running even after the widget tree was disposed": a frame callback from Flutter's
system-fonts handler (`RelayoutWhenSystemFontsChangeMixin`) outlives the test. The analyzer was clean. Since 11 Dec
CI is pinned to 3.47.4, the version the apps are built with. Move the local SDK and CI together:

- [ ] Find why the fonts message lands after a test ends on 3.50 and fix the tests (or their shared setup)
- [ ] Raise `flutter-version` in `.github/workflows/ci.yml` and the stack table in using.tech.md
- [ ] Build both apps on 3.50 and check them on the phone before the next Play upload

### API e2e suite: tests time out when all files run

Labels: plan, api

Each e2e file passes on its own (app 71, automations 3, features 23, safety 7 on 10 Nov 2026), but a full
`npm run test:e2e` fails 4–5 tests by timeout, different ones each run (dispatch ranking, search radius, campaigns,
reminders). The files already run one at a time, so something a file leaves behind (Redis keys, drivers still
indexed online) slows or misleads the next. Find it and clear it between files, so a full run is trustworthy again.

### Remove old Rido resources

Issue: #13 · Labels: plan, infra

- [ ] The `com.rido.*` entries on the Android Maps key
- [ ] The old Firebase project
- [ ] The old local `rido_*` Docker volumes

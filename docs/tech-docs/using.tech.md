# Tamil Taxi: Technology & DevOps

Single technical reference for the Tamil Taxi monorepo. Keep it current: update this file whenever the stack, services,
environment variables, commands or infrastructure change.

Last updated: 12 Dec 2026 (staging moved to a new AWS account, same IP and names, see 9b; nightly database backups to S3, `scripts/backup_db.sh`, see 9b; staging API at `466a028`, see 9b; sign-ins at a launch rush: the wrong-code brake also needs half of all codes wrong, per-IP sign-in limits 50/100 per 15 min; load test of one t3.small: about 3,600 open connections and 240 bookings a minute, see 9b Capacity; `scripts/loadtest/`). Earlier, 11 Dec 2026 (staging API and admin at `1210272`, see 9b; admin trip page: **Who got this ride**, every search round and every driver offered the trip with how it ended (`TripOffer`, `TripSearch`), and **Drivers near the pickup** with **Offer this ride** for a searching trip, see "Dispatch log and offers by hand" in 6 and "Who got this ride" in 6b; admin SOS page: the trip's live link (copy, WhatsApp) and **Handed to…** records (`SosHandoff`), see 6d; website: `/links/`, a link-in-bio page for Instagram with the two apps, the website, Contribute and WhatsApp, see 6e; `GET /cities` lists the cities oldest first; the rider app opens Home where the phone was last located, see 6z; rider Home banners "Earn in your free time" (driver app on Google Play) and "Help build Tamil Taxi" (the Contributors page) live instead of the two earlier ones, made from HTML in `docs/design/assets/banners/`, see 6j). Earlier, 10 Dec 2026 (website: a Contributors page `/contributors/` with photos, the volunteer roles and the contribute form, and a Contribute button on the home page and in the top bar, see 6e). Earlier, 9 Dec 2026 (staging API at `b09d890`, see 9b; sign-ins in the apps last a year, `JWT_EXPIRES_IN` 365d, admin panel 30 days; login codes on WhatsApp through WATX again, by SMS through StartMessaging only when WATX refuses, see "Login codes on WhatsApp, SMS as the backup" in 6 and the `WATX_*` rows in 2). Earlier, 7 Dec 2026 (admin Heatmap: full window width and a city picker that moves the map and counts only that city, see "Heatmap" in 6b; staging admin at `5d0e4cd`, then `6778f14` (the Live map shows only the picked city), see 9b; admin Live map: full window width, a city picker that moves the map to the city's service area, riders with the app open lately and when they were seen (`GET /admin/live/riders`, `riders:seen` in the Redis keys), see "Live" under Pages in 6b; staging API and admin at `c02bea0`, see 9b; support replies: resolving a ticket in the admin can send the user a message, pushed and kept as `SupportTicket.reply`, see "Support replies" in 6; quiet drivers: an online driver with no GPS for 10 minutes and no active trip is taken offline by the job `drivers.quiet-sweep`, and their app's next fixes bring them back if it was only out of reach (`driver:quiet:<id>`); going online is refused further than the widest search radius from every service area (`403 OUTSIDE_SERVICE_AREA`); see "Driver GPS uploads" in 6 and the Redis keys; staging API at `2b1a21e`, then API and admin at `2c54ad0`, see 9b). Earlier, 6 Dec 2026 (admin panel sign-in by email and password: `AdminLogin` table, `POST /auth/admin/login`, a phone code never gives an ADMIN token, owners set staff sign-ins in Team › Staff, admins change their own from the account menu, `npm run admin:login` on the server, see "Admin sign-in" in 6b and "Team" in 2; staging API and admin at `07a733d`, see 9b). Earlier, 3 Dec 2026 (login codes by SMS through StartMessaging instead of WhatsApp, see "Login codes by SMS" in 6; WATX and the WhatsApp welcome messages removed, see 6l; SMS code autofill in both apps, see "SMS autofill" in 6; staging API and admin at `62f7136`, see 9b). Earlier, 14 Nov 2026 (staging API and admin at `63888a0`, see 9b; rider 0.1.3 (4) and driver 0.1.4 (6) bundles built, see RELEASES.md; Home's saved-place shortcuts in the main coral, see 6g; place searches in both apps start from the first letter and wait 1 s after the last key, no "Type at least 4 letters"; P-08's drop search lists other towns too, leaning towards the pickup, so typing Ooty offers outstation like Rapido; pickup searches and place pickers stay inside one city, see "Search places" in the Google Maps table). Earlier, 13 Nov 2026 (Choose a ride like Namma Yatri's: places pill on top, km and time in the sheet, small pins on the map, and Google's own map style in both apps, see "Ride and goods lists" and 7a; the Auto Priority vehicle removed, see 6f; driver plans removed from the code: no `subscriptions` module, `Plan` / `Subscription` / `Payment` tables, plan settings, admin pages or driver plan screens, see 6a. Earlier today: Choose a ride (P-10): the sheet opens at 0.72, stops there or at 0.42, and the route re-fits above it once it settles, like Namma Yatri's, see "Ride and goods lists"; Google map re-fits go after a new map padding, see "Fits above a sheet" in 7a). Earlier, 12 Nov 2026 (app maps in the "Tamil Taxi warm" style: warm land, coral highways with numbers, landmark icons, see the map engine notes in 6; staging API and admin at `5ec22ea` and Coimbatore's 25 pickup points seeded, see 9b; popular places for new riders on Home, from their city's pickup points (`GET /places/popular`), and Coimbatore's 25 starting pickup points for `seed:zones`, see "Popular places for new riders" in 6g and the commands table; map routes dark (`TtColors.route` = navy 900, 4 px) with a soft white shimmer on route previews instead of the light slate line, smaller pickup / drop name chips, and P-10's map no longer moves when the ride sheet is dragged, see "Fits above a sheet" in 7a and "Ride and goods lists"; Home banners: 90% wide with the next one peeking in, a smaller ×, and the admin shows each picture's size to make and checks the chosen file, see 6j; staging API and admin at `b897034`, see 9b; admin Riders lists signed-up riders only: unfinished sign-ups (phone verified, no name, no trips) and deleted accounts are behind a Sign-up filter (`?signup=`), and the Dashboard's Riders count matches, see "Driver and rider pages kept apart" in 6b). Earlier, 10 Nov 2026 (staging admin at `292f6bf`, see 9b; staging admin at `2a830e6`, see 9b; admin Zones tab: search, a map label scrolls the list to its zone and a list row moves the map to it, see "Zones tab: search and map ↔ list" in 6b; staging API at `059559b` and Chennai's 100 zones seeded, see 9b; `seed:zones`: a city's starting zones from OpenStreetMap points, Chennai's 100 pickup points and demand areas, see the commands table; API JSON bodies up to 512 KB so a big city's service area (up to 20,000 hexes) can be saved, see "Admin API" in 6; busy-zone nudges and a one-zone Surge now push only the city's drivers near the zone (last fix within `maxSearchRadiusKm`, or none known), see "Busy-zone nudges" in 6b; place search kept to the rider's own city (the pickup's, else the last map pin's, else the nearest), not one rectangle over every city, see "Search places" in the Google Maps table; Google Play's in-app review sheet in both apps (`PlayReview.ask()` in `tamiltaxi_ui`, package `in_app_review`): the rider's after submitting a ride rating or Done on a delivered parcel, the driver's on going offline after a day with rides, see the stack table; driver **Meter** (D-42), a tab next to Home and a button on the Home map: for a passenger picked up off the app, it counts the distance from the phone's GPS with no internet and prices it with the fare engine at the driver's rates, the driver offline meanwhile; it shows where the trip started (map and address) for the passenger to check, and each ended trip goes to `POST /drivers/me/meter-trips` (table `MeterTrip`, migration `20261110120000_meter_trips`) and counts in Earnings, see "Meter" in 7c8; staging API at `cd32cf6`, see 9b, and at `92ab7ee`; drivers use the app before approval: Home after sign-up with a verify banner and Go online locked until an admin approves them, Account › Vehicle & documents, see "Driver app, the app before approval" in 6c; D-06 City is a dropdown of the service cities, the one nearest the phone picked to start with (it used to show the API's first city, Virudhunagar on staging), sent as `cityId` with the details). Earlier, 9 Nov 2026 (admin **Engage** hub at `/engage`: Overview, Automations, Campaigns, In-app and History, old links redirect, see "Sidebar" in 6b; reminder messages written by admins, one picked at random per send, and no reminder for a trip that can't be booked (e.g. a search from Ooty), see 6k; WhatsApp welcome messages: an approved WATX template once per account when a rider signs up, a driver registers or a driver is approved, each switched on in the admin, triggered by domain events (`@nestjs/event-emitter`), see 6l; staging API and admin at `619c322`, see 9b; staging API and admin at `d3db661`, see 9b; admin driver and rider pages kept apart: no tabs between them, the rider page shows only riding, Riders lists drivers who booked a ride, see "Driver and rider pages kept apart" in 6b; staging API and admin at `3896d94`, see 9b; admin user and driver pages show where the apps last placed someone and when: a driver's newest GPS fix, also after going offline, and a rider's map pin, kept 30 days in Redis, see `driver:lastfix` and `rider:lastpin` in the Redis keys). Earlier, 6 Nov 2026 (permission prompts one at a time (`PermissionPrompts`): the rider's location prompt on Home waits for the notification prompt after sign-in, which used to cancel it, see "Permission asked on every visit" in 7a; map badges are Google markers: the zone and demand labels, the Surge / High demand pins, the GPS-lost mark and the ETA bubble stay on their place while the map is dragged (`MapBadge`, see "Fits above a sheet" in 7a). Earlier, 5 Nov 2026 (staging API and admin at `320e1df`, see 9b; outstation round trips priced by time like Red Taxi: both ways' km, waiting there by the hour, allowance per 24 hours, straight back by default, a late return added at the end, see "Outstation" in 6g; staging API at `e5f3f14`, see 9b; live surge guarded against fake demand: only riders with a finished trip count, never a driver's own account, a booking cancelled within a minute before any driver took it is taken back out, and drivers who went offline in the demand window still count as supply, see "Demand zones and surge" in the H3 plan). Earlier, 4 Nov 2026 (driver: Surge and High demand chips on Home open a map and list of the areas, nearest first, see 7a0; driver Home map: a label whose zone's top edge is out of view stays in view inside the zone, see 7a0; driver Home map: zoomed out, labels are smaller and never cover a zone, the High demand label on its hex's top edge, see 7a0; driver: Go offline asks first; driver Home map: zones with thin hexagon edges and softer colours, short labels when zoomed out, labels on a zone's top edge and only for what is in view, see 7a0; staging API and admin at `cf87969`: finer zone hexagons, the per-city driver map and 401 for blocked accounts live, see 9b; zones may use finer hexagons than their city, down to res 10, see "Zones editor" in 6b; driver Home map: admin zones (surge, busy, no service, pickup points) outlined and labelled, tap for details, and a slim online panel, see 7a0; Didit removed: identities checked by hand only, no daily selfie or rider Verified badge, migration `20261104120000_remove_didit`, see 6c; staging API and admin on the domain: `https://api.tamiltaxi.co.in` and `https://admin.tamiltaxi.co.in`, the sslip.io names still served for apps up to 0.1.1, share links on the domain, see 9b; website: the official Google Play badge for both apps, the footer links the driver app too, see 6e). Earlier, 3 Nov 2026 (both apps live on Google Play production in India; the website's download buttons now link to the listings, see 6e; staging API and admin at `3dd117c`: the check by hand is licence + Aadhaar + profile photo, the admin Review dialog, driver pushes only for a rejection or the final approval, see 6c and 9b; earlier, `9fef08c`; identity check by hand: drivers upload the licence, Aadhaar and a selfie for an admin when setting `manualIdentityCheck` is on or Didit can't be used (Didit now gives $10 free credit a month, not 500 checks); every profile photo waits for an admin; the daily selfie passes when Didit is down, see 6c; staging admin at `78b18a3`: the maps' Places switch, see "City boundary" in 6b and 9b; earlier, admin at `52f4be2` with the Map ID: city boundaries live; API and admin at `24340fe`; admin maps outline each city's limits with **Google's own boundary** by default once a Map ID is set (`NEXT_PUBLIC_GOOGLE_MAP_ID`; `City.placeId`, migration `20261102120000_city_place_id`), see "City boundary" in 6b. Earlier, 2 Nov 2026: Zones tab: the zone list sits left of the map, exactly the map's height, and scrolls on its own with a visible scrollbar and a fade while more zones are below; the page and the map stay put; staging admin deployed at `d1aadde`, `106f5b3` and `8b0f6c8`, see 9b; admin maps easier to read: each zone kind has its own colour and every zone one solid edge; on the Zones tab, the heatmap and the live map the service area is a slate edge, not a hexagon grid, see "Colours" under the map editor in 6b; the heatmap legend no longer shows "1–0" bands for little or no data; staging test data cleared before the Play production launch: only the admin accounts and config are left, see 9b). Earlier, 1 Nov 2026 (staging admin deployed at `2fb594b`, API at `56f879c`, see 9b; admin **Team** (Setup › Team): staff added by phone and **custom roles** with view / change permissions per area, checked by the API on every request, see "Team: staff and roles" in 6; staging API and admin deployed at `6e7fdc4`, see 9b; pickup points get a **meeting spot** (`Zone.meetingPoint`): a booking picked up inside shows the driver "Meet at Gate 2, P1 parking" as the pickup landmark, see "Zone rules" in 6b; **busy-zone nudges**: a demand or surge zone with `nudgeDrivers` pushes the city's offline drivers when its riders go unserved, see "Zone rules" in 6b; **zone rules**: time windows (days, hours past midnight too, a date range), surge for chosen vehicles only, no-service zones that stop only pickups or only drops, and **Surge now** (a temporary surge over the city or a zone, ending by itself, optionally pushing the city's drivers; autos left out by default), see "Zone rules" in 6b; drivers have a **home city** (`Driver.cityId`, migration `20261101160000_driver_city`): set when they first go online inside a city, or by an admin in the driver's profile; the city page has a **Drivers** tab and All drivers a City column and filter (`?city=<id>|none`), see "City page" in 6b; city page restructured: full window width, link tabs Overview · Service area · Zones · Fares · Rentals & more · Settings (only the open tab's data loads), the Overview with today's and 7 days' bookings, missed share, wait for a driver and drivers online, per zone too (`GET /v1/admin/cities/:id/stats`), see "City page" in 6b; **admin levels**: owner, support, and city admins (support with assigned cities who set up those cities), enforced by the API (`@OwnerOnly`, `assertCityAccess`) and mirrored in the panel, see "Admin levels" in 6; admin **Server health** (System › Server health, `GET /v1/admin/system`): CPU, memory, disk, database and Redis, Google Maps calls per SKU against the free monthly calls and push results (counted in Redis by `UsageService`), the newest backup in `BACKUP_DIR`, see "Server health" in 6b; driver documents get a **valid-until date** when an admin verifies them: reminders 30 and 7 days before, rejected the day after, Documents › Expiring soon and a dashboard count, see "Document expiry" in 6c; admin **Missed rides** (Trips › Missed rides, `GET /v1/admin/missed`): riders who got no driver, by hour, vehicle and area, with the riders to call back; a "Missed today" tile on the Dashboard; the heatmap's unmet layer uses the same rule, see "Missed rides" in 6b; staging API and admin deployed at `96499af`, see 9b; autos charge the Tamil Nadu government fare (G.O. Ms. No. 366, 27 Oct 2026): Auto ₹50 for the first 1.8 km, then ₹25 a km, no time charge; Auto Priority 1.2× that; Parcel on Auto the same with a ₹55 minimum; a ₹0 time charge line is no longer shown; the government night fare for autos: booked 10 pm to 5 am, the whole fare, the minimum included, × 1.5 (`autoNightMultiplier`, admin Settings › Pricing & surge), shown as "Night fare 1.5x" on the peak line (`night: true`) and on the driver Rate card, see "Government auto fare" in 6f. Earlier, 31 Oct 2026: website on the Clean White logo: white header, new app icons, favicon and social image, see 6e; website redesigned after uber.com/in and cumta.tn.gov.in: dark hero, service cards with the vehicle art, how it works, Deliver, Safety, a Government's vision band quoting the 2026 manifesto's "Tamil Taxi app" promise with a photo slot, drivers, FAQ with FAQPage data, text size A / A+ / A++, mobile menu, see 6e. Earlier, 18 Oct 2026: Packers & Movers PH-01 / PH-02 redesigned like Porter, PH-03 in the same style with no sideways rows: step 1 asks only where, with Ground floor · Lift · No lift chips and a floor sheet; home size moves to step 2 with the items, see 6h; parcels in town like Porter: **Parcel on Scooty** (`SCOOTY_PARCEL`, up to 20 kg, scooters with Parcels on) added, and the **truck left the in-town parcel list** (Packers & Movers and goods to another town only; `inTownKinds`), see 6f; earlier, 17 Oct: app versions and staging deploys in `docs/RELEASES.md`, planned work in `docs/ROADMAP.md`, mirrored to GitHub releases, milestones and issues by `.github/workflows/github-sync.yml` (routine: `docs/GITHUB.md`); driver D-03c Permissions after the OTP and at start-up: precise location, notifications, display over other apps, full-screen alerts and no battery limits must all be allowed to continue, see "Driver permissions" in 7; Play installs of the driver app showed a blank map: its Play signing SHA-1 is now on the Maps key, see "Maps key" below; earlier: 16 Oct, store-review numbers: `OTP_REVIEW_PHONES` get no WhatsApp code and sign in with the fixed `OTP_REVIEW_CODE`, in live mode too, see "Login codes on WhatsApp" in 6; Google Play submission pack in [docs/play-store/](../play-store/README.md): every Play Console answer for both apps (store listing, App content, Data safety, driver foreground-service and full-screen-intent declarations), the store graphics of both apps (6 phone, 6 + 6 tablet screenshots each, from real phone captures with Google Maps, framed by `scripts/store_screenshots.py`; ChatGPT art for the feature graphics; the driver's UPI QR blurred) and the fixes needed before upload (upload key, Play App Signing SHA-1 for the Maps key and WATX templates, privacy policy text), see 6e; earlier, 15 Oct: automations: "Siva, Ooty?" after an unbooked quote, usual-trip reminders and admin festival campaigns on the `suggestions` channel, see 6k; admin tidied: 13 sidebar items with related pages as tabs, Settings in two panes, see 6b; a local drop beyond the city offers "Book outstation instead?" and opens P-35 with it, see 6g; Admin › Splash & banners: a festival splash and swipeable Home banners in the passenger app, see 6j; login codes go out on WhatsApp through WATX, one template per app, and fill themselves in on P-04 / D-03b (zero-tap, `packages/tamiltaxi_whatsapp_otp`), see "Login codes on WhatsApp" in 6; earlier, 14 Oct: design asset library [docs/design/assets/](../design/assets/README.md): the logo masters, Play Store icons, vehicle art and pictures in one place; `brand_icons.py` builds from the logo masters there, `vehicle_icons/build.py` copies its WebPs there; earlier, 13 Oct: both apps: new Clean White logo (navy car and தமிழ், coral pin and TAXI; the driver's with DRIVER under it) on the launcher icon, the white native splash, P-01 / D-01, P-02 / D-02, rider About and the driver bubble, see "Logo (13 Oct 2026)" in 9; maps in both apps, like Ola's: a thin (3 px) light slate route (`TtColors.route`), the pickup a green dot in a soft halo (`PickupHalo`), the drop a red pin; route previews (P-10, PP-06, `TtMap.animateRoute`) keep a soft darker glow gliding slowly along the route from pickup to drop (4 s loop); P-10 marks both places with Ola-style white name chips instead of the dot / pin (`pickupLabel` / `dropLabel`; the phone's location by its street address; tap: move the pickup, search the drop again), drawn as Google map markers so they stay put while the map is dragged; drop pins in lists are red; rider P-10: full-screen map with the route fitted above a sheet that opens half way and drags up to every ride, see "Ride and goods lists"; rider Home: the Rental and Outstation tiles show a big coral stopwatch / suitcase in front of a white car, laid out like Ola's tiles, built with the vehicle miniatures, see "Vehicle pictures"; earlier, 10 Oct: each ride request goes to `offerFanOut` drivers at once, 3 by default, like Rapido: the first to accept gets it and the others' cards close; 1 = one driver at a time as before, see "Dispatch" step 5; staging API and admin deployed at `21ed3a6`, see 9b; earlier, 9 Oct: the parcel sender sees the delivery OTP on PP-09 too, not only PP-08, and its button sends the OTP with the tracking to the receiver; D-22a offers "Call the sender" when the receiver doesn't have the code, see "Delivery OTP" in 7b; earlier, 8 Oct: one welcome screen in each app, like Ola's: a picture on a soft coral panel, a headline and "Continue with phone number"; no carousel; driver D-02 has no separate Log in, the OTP step tells new and registered drivers apart; ChatGPT 3D pictures of a Tamil auto driver and a rider with our vehicles (`TtWelcomeView`), see "Welcome screen" under the rider intro; earlier, 6 Oct: live cars glide on rider maps: the driver's car along the road between GPS fixes (`VehicleGlide`, see 7a), nearby cars between refreshes (hourly marker `id` from `GET /drivers/nearby`), and the rider's trip reads carry `driverLocation` so the car shows at once after a restart, see 6; one ride OTP per rider, Rapido style, changed by admins when overheard: `User.rideOtp`, `POST /admin/users/:id/ride-otp`, see "One ride OTP per rider" in 6; system-design notes started: [system-design-notes.md](system-design-notes.md) compares our real-time design with Uber's and keeps the optimization backlog; Contribute page removed: no Account › Contribute in either app, no Settings › Contribute in the admin, `GET /app-config` has no `contribute` block, see 6a; locate-me on Home and P-09 moves at once to where the phone was last seen, follows the fresh GPS fix with a spinner (`MapCircleButton.busy`) and says when the location can't be found; P-09's used to go back to where the pin started; new vehicle miniatures for every vehicle: soft 3D, white with a coral accent, pointing right, built by `scripts/vehicle_icons/build.py` from ChatGPT sheets, see "Vehicle pictures"; slimmer ride lists: 64 dp rows, only the chosen one outlined, "For me" chip in the P-10 header, fare details from its ⓘ, see "Ride and goods lists"; lighter Home: one-line pickup pill, quiet SOS button, pills for saved places, 56 dp place rows, four More ways tiles, see 6g; Pink Taxi strip on P-10 for women riders (pink vehicles when on), 60 dp ride rows, see "Ride and goods lists"; Book Any on P-10 (Auto, Mini, Sedan or SUV, the fare of the one that comes), see "Book Any on P-10"; lighter Parcel home PP-01 (grey route card, 3-column vehicle tiles, one Packers & Movers row), see 6h; Home sheet snaps to down / middle / up like Rapido's, see "Home sheet stops"; staging API deployed at `c893959`, see 9b; "Received on UPI" is stored on the trip, `POST /trips/:id/payment`, see the driver trip
endpoints in 6; flow audit fixes in the API: a deleted account's old tokens stay rejected without Redis, see
the `DELETE /me` note in the 3 Oct audit section; drivers can book in the passenger app and are never offered their
own trip; a scheduled trip waits while the rider has one under way, see 6g. Earlier, 3 Oct: driver app: no Refer a driver and no Delete account: drivers raise a "Delete my account" ticket and their records are kept 6 months for police enquiries, see the `DELETE /me` note in 2; the Design gallery row shows only with `--dart-define=TT_DESIGN_GALLERY=true`; number plates: white for bikes and scooters, yellow T-board for every other vehicle (`NumberPlate.vehicle`); avatar photos are round inside their ring (were square, covering it); Help & support: topic tiles in even rows (an odd last one takes the row), tickets shown by a short reference (`formatRef`, "#TOQDMWR9"); rider PP-03: the form is a movable sheet over the map, "Set on map" in the first drop search, "I'm receiving it myself" shows a Receiver card, see 6h; Parcel on Auto (`AUTO_PARCEL`, up to 100 kg inside the auto), driver Services with pauses and a Rate card, goods shown in kg only, see 6f and 7c8; rider parcels in 5–6 taps like Rapido: start from the drop, Switch, details optional, see 6h; Home lists the last 3 places under the search; the "0% commission / no subscription" message now appears only where it matters, see 6a; D-05 vehicle cards show passengers or load; completed the interrupted 2 Oct Claude audit; see the completion handoff below; passenger home footer: a new picture (`assets/illustrations/home_footer.png`, 256-colour PNG, 195 KB) replaces the generated SVG; `scripts/footer_art/` and flutter_svg removed; rider Home: the top pill shows the greeting over the pickup area ("Good morning, Priya" / "Mahaganapathi Nagar, Vellalore"; tap to move the pickup on P-09, green pickup pin there), no initials avatar, during a trip the greeting alone; maps: Android took the initial camera before `mapPadding`, so a route fitted above a sheet sat behind it (PP-06, P-10, the trip screens): the Google map places its camera again once it is created, fits keep the whole drop pin in view, P-22 fits its route, see 7a; rider parcels: PP-02 / PP-03 open on a map with a fixed pin (move the map to fine-tune the point), the drop is searched first, compact location rows, see 6h; "House shifting" is called **Packers & Movers** in every app (code keeps `shifting`); Activity: one card per trip under day headers (Today, Yesterday, 30 Sep); live mode uses the real date (`TtClock.useRealDate`); pickup and truck pictures, cut out of their painted checkerboard by `scripts/vehicle_icons/checker_cutout.py`; house shifting goes only to movers who switched it on with enough helpers, see 6h; prices per city: admin › City › Rentals & more sets rentals, outstation, goods to another town and house shifting prices, `CityModePricing`, `GET /fares/rates`, see 6i; driver app: house shifting request cards, D-21c move details and items, D-22c price lines; rider app: house shifting PH-01 … PH-05 with typed items, goods to another town on PP-01 / PP-06, "I'm receiving it myself" and Save as on PP-03, load beds on PP-06, see 6h; API: goods to another town (one way, by the km) and house shifting (`POST /fares/shifting-quote`, `Trip.shifting`, scheduled parcels), admin House shifting card, see 6h; driver app: rental / outstation request cards with the pickup time of trips booked ahead, voice line, rental clock on D-18c, fare lines on D-19c, see 6g; rider app: Rental (P-34) and Outstation (P-35 / P-35b) from Home, booking for later with P-36 "You're booked" and Upcoming on Home and Activity, mode fares mirrored in `ride_modes.dart` against the shared `ride_mode_cases.json`, see 6g; screen transitions: one slide-and-fade for every page in both apps, see 7e; API: cab rentals (hourly packages), outstation one way / round trip and trips booked for later (`SCHEDULED`), see 6g; nearby vehicles on rider maps (`GET /drivers/nearby`, no ids, ~55 m grid) and coloured top-down markers; ride tiers Scooty, Auto Priority, Sedan, SUV beside Bike, Auto and Mini (`CAB`), see 6f; driver sign-up: OTP → one D-07 Registration page (vehicle card + checklist, review and rejections on the same page) until approval, D-10 / S-09 removed, sign-up step bar aligned left; no built-in city: place search, area names, map starts and app messages come from the `City` rows (`serviceCitiesProvider`, `CityDefaults`, admin `cityView`); maps re-fit to `fitPoints` whenever they or the visible area change; rider splash intro: P-01 plays a 2 s animation from the native splash frame: the icon's kolam ring draws itself, the x's lane dashes glide, the tagline rises (`KolamRing`, `TtAppName.laneShift`, `SimTimings.intro`); passenger home: the Ride sheet ends in line art of Tamil Nadu under "#NammaOoru · Made in Coimbatore" (`HomeFooter`, SVG via flutter_svg, drawn by `scripts/footer_art/build.py`), `MapBottomSheet.footer` slot; maps: hexes only, no circles anywhere: mock demand map and S-08 service area as H3-sized hexes (`hex_grid.dart`), S-01 search area as hex cells, hex "location lost" marker (the search radar pulse stays round), `MapZone` circles removed from `TtMap`; app screen audit fixes: chips / labels cut off on P-08, P-10, P-25, D-03a, D-14, D-14b, attributions under the status bar, PP-07 pickup under the sheet, rider privacy text and chat header no longer claim masked numbers, old "r" mark on the driver UPI QR and `RD-` trip codes, D-26 document count; `docs/design` is now screenshots of the apps, refreshed with `scripts/export_design.py`; admin dashboard: Needs attention strip + Today / People & places sections; admin global search: Ctrl+K palette over `GET /admin/search`; admin driver + account pages: More menu (edit, push, take offline, block), Driver profile / Account tabs, Notes + History cards, Remind on Approvals; admin people API: notes, activity history, direct push, driver detail edits, take offline; admin list views: status tabs with counts, sort, more filters, 20 / 50 / 100 rows, phone search ignoring spaces and +91, lean list queries + indexes; sidebar regrouped into collections (Overview, Drivers, Riders, Trips, Money, Platform, System; collapsible), Settings section chips + find; driver approval switch `driverAutoApprove` + Drivers › Approvals queue with bulk approve, hold / reject reasons pushed to the driver; 30 Sep: public website `apps/web`: static Next.js export with home, privacy policy, terms and account deletion pages for Google Play; pink Butterfly band on driver request cards for women-preferred and women-only trips; back fixed on the driver OTP screens; driver request cards swipe right to accept / left to decline, rail icons for best ₹/km, closest pickup, parcel, Butterfly, Verified; Go To / Stay In bar on the driver request screen; driver Home: Go To / Stay In row and sheet with saved areas, Parcels too switch, mixed ride/parcel request stacks; rider adds extra (+₹10/20/30) to a search nobody took, shown to drivers as "₹50 + ₹20"; parcel on bike: bike drivers also get goods-bike parcels unless they switch it off; Stay In and saved areas in driver booking preferences; kolam app icons + matching native/Flutter splash, overlay notification icon fix; 29 Sep: renamed Rido → Tamil Taxi: packages, app IDs `com.tamiltaxi.*`, `Tt*` widgets, `TT_*` defines, database `tamiltaxi`; new logo in `TtWordmark`; open-source repo: AGPL-3.0, contributor docs, CI, COST_AND_SCALING.md; DEV_OTP_CODE for dev-mode sign-in; bike taxi and auto test drivers; stacked requests shown as a comparison list with a ring rail; stacked driver requests: up to 3 open at once, chips to switch, accepting one releases the rest; driver booking preferences: go home, farthest pickup, trip length, filtered in dispatch; driver requests: swipe to accept and read aloud in English / Tamil; D-07 per-document cards + Help button; nearest high-demand area on driver Home with area names and directions; test drivers seeder for cab, goods bike, truck, mini truck and pickup; driver ETAs for P-10 and dispatch in one Route Matrix call; place search restricted to the service area with each suggestion's distance from the pickup; "Near KG Hospital" pickup landmarks from Google address descriptors, stored as `Trip.pickupLandmark` for the driver; traffic-aware travel time on P-10 / PP-06 (`travelMin`, fare unchanged); fare routes use the shortest of Google's alternatives; routes snap pickup / drop to a road a vehicle can stop on (vehicleStopover), fare screen reloads when a stop changes; "Did you reach safely?" after night rides; route deviation + night checks on the quoted route; stop detection during rides with an "Is everything OK?" check; server SOS + admin SOS page; live trip share links + public /track page; dispatch ranks drivers by 7-day offer record and idle time; driver cancellation-rate nudge and temporary pause; cancellation fee, off by default; cancellation fault verdict from signals; waiting charge after the free minutes at the pickup; fare sanity flags at completion + admin "Mark reviewed" and GPS path map; trip GPS breadcrumbs and actual distance; driver state cached in Redis for the GPS path; rich driver GPS fixes + offline buffer with batch upload; trip timeout jobs: not moving, no-show wait, stuck trips; driver cancel finds another driver; OTP out of driver step responses; structured cancellations with codes; durable Redis job runner for dispatch timers; trip race / OTP / rating / GPS-trust fixes; no default peak markup, surge before the minimum fare, notifier never crashes the API)

---

### Renamed from Rido (29 Sep 2026)

The project was called **Rido** until 29 Sep 2026. In code the prefix is now `Tt` (`TtColors`, `TtButton`), packages are
`@tamiltaxi/*` and `tamiltaxi_ui` / `tamiltaxi_data`, dart-defines are `TT_*` (was `RIDO_*`), Android app IDs are
`com.tamiltaxi.passenger` / `com.tamiltaxi.driver`, and Postgres uses database, user and password `tamiltaxi`.
Existing external resources keep their old names because they can't be renamed: the SSH key `rido-key.pem`, the
security group `rido-sg`, the EC2 tag `rido-server`, the AWS CLI profile `rido`, IAM user `rido-deployer`, instance role
`rido-ec2-uploads`, S3 bucket `rido-uploads-786020471552` (all in the old AWS account; the 12 Dec 2026 move to a new
account named its resources `tamiltaxi-*`, see 9b), the Google Cloud project
`rido-prod` (its API keys were renamed to `tamiltaxi-android-maps`, `tamiltaxi-server` and `tamiltaxi-app-services`).

After the rename, outside the repo:
- **Firebase: done 29 Sep 2026.** New project `tamiltaxi-85a28` with both new app IDs. Its `google-services.json`
  is in `apps/*/android/app/`, and staging's `FIREBASE_SERVICE_ACCOUNT_B64` holds its key (checked with a dry-run
  send). The old project `rido-93cd3` is unused and can be deleted once the new apps have received a push.
- **Maps key: done 29 Sep 2026.** `tamiltaxi-android-maps` allows `com.tamiltaxi.passenger` and `com.tamiltaxi.driver`
  (debug-keystore SHA-1); the old `com.rido.*` entries can be removed once no old build is in use. **17 Oct 2026:**
  Play's app signing SHA-1s are on it too (rider `37:05:1E…`, `3E:B9:63…`; driver `F2:7A:89…`). Without them a Play
  install shows a blank map (beige, Google logo only, no tiles or pins) and logcat says `Authorization failure` with
  the missing `<SHA-1>;<package>`: check that log first whenever a map is blank.
- **Local Docker:** the compose project is now `tamiltaxi`, so `docker compose up -d` starts fresh `tamiltaxi_*`
  volumes (run `prisma:migrate` and the seeds). The old `rido_*` volumes can be deleted.

## Interrupted audit completion — 3 Oct 2026

The driver OTP blank-screen fix and the five-agent audit were recovered from Claude's saved history and worktrees.
The API/admin and website commits already on `main` were preserved; the 34 remaining driver/passenger/shared commits
were applied, and unfinished changes were completed. Detailed checks and task coverage are recorded in
[claude-completion-2026-10-03.md](claude-completion-2026-10-03.md).

- Auth verification sends `app: passenger|driver|admin`; maps/places/fare quotes require an authenticated caller; rate cards remain public.
  The token carries that `app`. A passenger-app token always acts as PASSENGER, even for an account that also drives
  or administers, so one phone can drive and book rides (fixed 5 Oct 2026; tokens issued before then follow the
  account's role until the next sign-in). Dispatch never offers a driver a trip they booked themselves.
  Admin place proxy/reverse calls forward the token, autocomplete starts at 4 trimmed characters, and changing an
  account's role/block state invalidates cached authorization for existing sessions immediately.
- A number-plate change resets the RC review and approval. (The driver daily selfie was removed with Didit, 4 Nov
  2026.)
- `DELETE /me` deletes the signed-in account (204; 409 for an unfinished trip); admin can delete from the user page.
  The driver app has no Delete account (owner, 3 Oct 2026): a driver's records are kept at least 6 months for police
  enquiries, so drivers raise a "Delete my account" ticket (Account › Help & support) and support deletes the account
  after that. The rider app keeps Account › Delete account. The legal text (website and both apps) says so.
  Scheduled trips are cancelled. Old tokens stay rejected even if Redis loses the block flag (the retained row has
  `deletedAt`, checked when the account is read from the database), and admin edits of a deleted user return 404.
  Account identifiers, saved places, contacts, devices and driver KYC/photos are removed;
  historical trip addresses/routes remain. The instance role may `s3:DeleteObject` under `kyc/` (since 12 Dec 2026), so stored files are removed too.
- Images: `POST|GET /trips/:id/parcel-photo`, `POST|GET /trips/:id/delivery-photo`, and
  `POST|GET /tickets/:id/attachment` use authenticated access and multipart field `file`. Apps pick compressed images
  (1600 px, quality 80, up to 8 MB); upload failures preserve the booked parcel or created ticket. Driver D-21 shows
  the sender's image, D-22 takes delivery evidence, both ticket forms accept a real screenshot with preview/remove.
- **Support replies (7 Dec 2026):** `PATCH /v1/admin/tickets/:id {status, message?}`: a message (≤ 1,000 characters,
  trimmed) is kept as `SupportTicket.reply` (the latest one) and emits the domain event `support.ticket-replied`;
  `NotifierService.onTicketReplied` pushes it to the user's app by role (drivers' to the driver app, everyone else's
  to the rider app): title "Resolved: <topic>" (else "Support: <topic>"), body the message, channel `account`, data
  `{type: support, ticketId}`. `GET /tickets` returns `reply`; both apps show it in My tickets (a "Reply: …" line, and
  "Reply from Tamil Taxi" in the ticket's dialog) and a tapped push opens Help & support (not during a trip or job).
  In the admin (SOS & support › Support), choosing Resolved opens a dialog for the message (optional); the reply shows
  under the ticket.
- `GET /app-config` includes `scheduledDispatchLeadMin`; scheduling and explanations use it. Driver status pushes
  (`driver.status`) refresh application/profile data. Driver startup caches the last known application status per
  account; unknown/unapproved drivers stay on Registration offline. D-07 waits for real KYC/identity data and retries
  failed reads; a poll cannot navigate from beneath another onboarding screen. Unused DOB/sign-up selfie controls
  have been removed (identity checks still collect ID information).
- Live rides never use seeded pickups/drops or the public OSRM demo router. Selected pickups survive app resumes;
  scheduled dispatch updates restore unseen trips, completed-trip pushes open rating/details, in-progress notification
  taps preserve map/chat state, and `trip.no_drivers` ends a search even if the follow-up HTTP request fails.
- Driver lost accept/cancel responses and socket outages recover from the active trip. Withdrawn comparison offers
  never accept another offer; countdowns resume after a lock; overlay list updates preserve an in-flight accept;
  pauses during jobs apply when the job ends. Parcel/moving jobs have Help, Cancel, Chat and sender no-show before pickup.
- Account/support: loaded profiles replace live seed fallbacks, real WhatsApp/telephone/Play Store links, plain driver
  invitations, screenshot retry without a second ticket, ticket load errors/retry and real timestamps, saved-place notes,
  clearable email, scheduled parcel Activity, moving receipt lines, waiting-charge terms and moving-price Retry on all steps.
- The app's request queue supports the default server offer limit (3) with a small bounded queue. Raising
  `maxOpenOffers` beyond the app's capacity requires updating the app; the setting is not exposed in app-config yet.


## Owner recommendations

Notes from the owner. Each item gets a status and a plan once reviewed.

| # | Recommendation | Status | Plan |
|---|---|---|---|
| 1 | https://h3geo.org - opensource for geo data anlysing and driver - user match, ETA finding and more | **Done (25 Sep 2026):** service areas + zones, H3 dispatch (rings + ETA + batches), heatmaps, live demand/supply surge with k-ring smoothing, learned hex-to-hex ETA, compaction. Refs: Uber H3 blog, "How Uber finds your driver" | See [H3 plan](#h3-plan-owner-recommendation-1) |
| 2 | Make the app entirely free: 0% commission, no subscription; the owner pays the infra and drivers / riders can contribute | **Done (26 Sep 2026):** paid plans switched off (`driverPlansEnabled`); **removed from the code (13 Nov 2026)**, Contribute page in both apps (UPI button + QR, monthly running cost with breakdown). **Contribute page removed (6 Oct 2026)** | See [Free app](#6a-free-app) |

---

## 1. Stack at a glance

| Layer | Technology | Version | Where |
|---|---|---|---|
| Monorepo | Turborepo + npm workspaces | turbo 2.11, npm 11, Node 24 | root `package.json`, `turbo.json` |
| Mobile apps | Flutter (Material 3), Android only | Flutter 3.47 / Dart 3.13 | `apps/passenger`, `apps/driver` |
| App state / routing | Riverpod 3, go_router 17 (pinned: 18 needs `material_ui`) | | `lib/state`, `lib/router` |
| Shared Flutter code | `tamiltaxi_ui` (theme, widgets), `tamiltaxi_data` (models, seed, fare engine, repositories, simulator) | | `packages/` |
| Backend | NestJS 12 (ESM), TypeScript 5.9 | | `apps/api` |
| ORM / DB | Prisma 7 (driver adapter `@prisma/adapter-pg`) + PostgreSQL 17 | | `apps/api/prisma` |
| Cache / realtime state | Redis 7 (ioredis 6) | | docker `redis` |
| Realtime | Socket.IO (`@nestjs/platform-socket.io`), namespace `/rt` | | `apps/api/src/modules/realtime` |
| Auth | Phone OTP (Redis) → JWT (`@nestjs/jwt`); admin panel: email + password (Node scrypt) | | `apps/api/src/modules/auth` |
| Domain events | `@nestjs/event-emitter` (EventEmitter2): modules emit, others react in `@OnEvent` listeners | 12.0.1 | `apps/api/src/core/events` |
| Maps (apps) | Google Maps SDK for Android when a key is set, else flutter_map + CARTO light tiles | | `packages/tamiltaxi_ui` TtMap |
| Maps (APIs) | Google Places API (New), Geocoding API, Routes API; live fallback to a local curved line; OSRM/seed data only in mock mode | | `apps/api/src/modules/maps`, `tamiltaxi_data` |
| Location | geolocator (Android fine/coarse location) | 14.x | passenger app |
| Text-to-speech | flutter_tts (phone's own TTS voice, English / Tamil) | 4.x | driver app: new requests read aloud |
| Play reviews | in_app_review (Google Play's in-app review sheet; Google decides when it shows) | 2.0.12 | `tamiltaxi_ui` `PlayReview.ask()`: rider after rating a ride or a delivered parcel, driver on going offline after a day with rides |
| Admin panel | Next.js (App Router, Turbopack, `output: 'standalone'`), React, TypeScript | Next 16.3, React 19.3, TS 5.9 | `apps/admin` |
| Admin UI | shadcn/ui (radix-nova style, Radix UI), Tailwind CSS v4, lucide-react, sonner toasts, Recharts (shadcn chart) | shadcn 4.21, radix-ui 1.6, Tailwind 4.3, Recharts 3.8 | `apps/admin/src/components/ui` |
| Admin maps | Google Maps JavaScript API via `@vis.gl/react-google-maps` (JSON-styled roadmap + satellite), H3 hexagons on `google.maps.Data` layers with h3-js | react-google-maps 1.10, h3-js 4.5 | `apps/admin/src/components/map`, `src/lib/hex.ts` |
| Website | Next.js static export (`output: 'export'`, `trailingSlash`), Tailwind CSS v4, lucide-react | Next 16.3 | `apps/web` |
| Tests | Flutter test (widget + flow), Vitest 4 (API unit + e2e, admin unit, website) | | `apps/*/test`, `packages/*/test` |
| Lint | `flutter analyze` (flutter_lints), oxlint + `tsc --noEmit` (API), ESLint 9 (`eslint-config-next`) + `tsc --noEmit` (admin) | | per package |
| Containers | Docker, Docker Compose | Docker 29, Compose 5 | `docker-compose.yml`, `apps/api/Dockerfile`, `apps/admin/Dockerfile` |

---

## 2. Repository layout

```
apps/
  api/                @tamiltaxi/api        NestJS backend (Prisma, Redis, Socket.IO)
  admin/              @tamiltaxi/admin      Next.js admin panel (shadcn/ui, Google Maps + H3 editor, heatmap), port 3001
  web/                @tamiltaxi/web        public website, static Next.js export → out/ (home, contributors, privacy, terms, delete account), port 3002
  passenger/          @tamiltaxi/passenger  Flutter passenger app (com.tamiltaxi.passenger)
  driver/             @tamiltaxi/driver     Flutter driver app (com.tamiltaxi.driver)
packages/
  tamiltaxi_ui/            @tamiltaxi/ui         theme, widgets, illustrations, bundled fonts
  tamiltaxi_data/          @tamiltaxi/data       models, seed, fare engine, repositories, simulator, road router
  flutter_overlay_window/  vendored plugin (MIT) for the driver's floating bubble
docs/
  tech-docs/using.tech.md  this file
  COST_AND_SCALING.md      running cost per trip, free tiers, P-10 ETA and OSRM plans, scaling stages
  tech-docs/system-design-notes.md  design learnings vs our system, optimization backlog (SD-n)
  GOOGLE_MAPS_SETUP.md     Google Maps keys
  design/                  exported design frames + index
  private/                 owner-only docs (business plan, pitch, build prompts): git-ignored, not published
.github/              CI (analyze + test, API e2e), issue and PR templates
scripts/              flutter.sh, dart.sh (SDK lookup), build_apks.sh, export_design.py, brand_icons.py, vehicle_icons/
LICENSE               AGPL-3.0; CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md next to it
docker-compose.yml    postgres + redis + api + admin (+ tools profile)
turbo.json            task pipeline
```

---

## 3. Commands

| Command | What it does |
|---|---|
| `npm install` | Installs Turborepo, API and admin dependencies (one workspace lockfile) |
| `npm run get` | `flutter pub get` in Flutter packages, `prisma generate` in the API |
| `npm run analyze` | `flutter analyze` / `tsc --noEmit` + oxlint (API) / `next typegen` + `tsc --noEmit` + ESLint (admin) |
| `npm test` | Flutter tests, API unit tests, admin unit tests (Vitest) |
| `npm run check` | analyze + test (cached by Turborepo) |
| `npm run build:apk` | Release APKs → `dist/tamiltaxi-passenger.apk`, `dist/tamiltaxi-driver.apk` |
| `./scripts/build_apks.sh [passenger\|driver]` | Same without Node; one app or both; always **one APK per app** (`dist/tamiltaxi-passenger.apk`, `dist/tamiltaxi-driver.apk`, arm + arm64, old ones deleted); checks the map key is in the APK |
| `cd apps/passenger && ../../scripts/flutter.sh build appbundle` | Google Play bundle → `build/app/outputs/bundle/release/app-release.aab`, signed with the upload key from `android/key.properties` (same for `apps/driver`); bump `version:` in `pubspec.yaml` before each upload |
| `npm run passenger` / `npm run driver` | `flutter run` for that app |
| `python3 scripts/export_design.py` | Renders every screen of both apps (Design gallery frames + the screens added after the design, `test/tool/design_export_test.dart`) and rebuilds `docs/design/` + its index. Needs Pillow |
| `npm run start:dev -w @tamiltaxi/api` | API with watch mode (needs Postgres + Redis) |
| `npm run test:e2e -w @tamiltaxi/api` | API end-to-end tests on an isolated `tamiltaxi_test` database + Redis DB 1 (migrated and seeded each run; dev data untouched) |
| `npm run seed:demo-trips -w @tamiltaxi/api [-- --clear]` | Add (or remove) ~2,000 demo trips for heatmaps and dashboards |
| `npm run seed:demo-people -w @tamiltaxi/api [-- --clear]` | Add (or remove) 40 passengers, 32 drivers (with KYC) and 12 tickets; run after demo trips, which it spreads across them |
| `npm run seed:test-drivers -w @tamiltaxi/api [-- --photo <file>] [-- --clear]` | 11 approved, verified test drivers you can sign into (dev OTP): cab 9100000101/102 (102 is a woman, for Butterfly), goods bike 9100000201/202, truck 9100000301/302, mini truck 9100000401, pickup 9100000501, bike taxi 9100000601/602 (602 a woman), auto 9100000701. Each gets a 90-day trial so they can go online with paid plans on. `--photo` sets a stored profile photo (needed on apps from 0.1.2). Idempotent; ids `test_drv_*` |
| `npm run seed:zones -w @tamiltaxi/api -- <city> [--dry-run]` | A city's starting zones from public data (`prisma/zones/<city>.ts`, OpenStreetMap points): each zone is the hexes around its points, cut to the service area; a hex an earlier zone of the same kind has stays with it. Only zones the city doesn't have by name are created, so admins' edits are kept. Chennai (10 Nov 2026): 63 pickup points (airport, Central, Egmore, CMBT, KCBT and other hubs; 18 railway stations; 6 bus stands; 31 Phase 1 metro stations) and 37 demand areas (IT parks, shopping, crowded areas, big hospitals); no surge or no-service zones. Coimbatore (12 Nov 2026): 25 pickup points (airport; Junction, North, Podanur, Peelamedu, Singanallur and Irugur stations; Omni, Mettupalayam Road, Singanallur and Vadavalli bus stands; 4 malls; 6 big hospitals; CODISSIA, TIDEL Park, VOC Park, Race Course), which are also Home's popular places; Gandhipuram and Ukkadam left to the city's own zones |
| `npm run prisma:migrate -w @tamiltaxi/api` | Create/apply a migration in development |
| `npm run prisma:deploy -w @tamiltaxi/api` | Apply migrations (CI / production) |
| `npm run prisma:seed -w @tamiltaxi/api` | Seed places and the Coimbatore service area (idempotent) |
| `npm run dev -w @tamiltaxi/admin` | Admin panel on http://localhost:3001 (needs the API; `API_URL` defaults to `http://localhost:3000/v1`) |
| `npm run build -w @tamiltaxi/admin` / `npm run start -w @tamiltaxi/admin` | Production build / serve on :3001 |
| `npm run dev -w @tamiltaxi/web` | Website on http://localhost:3002 (no API needed) |
| `npm run build -w @tamiltaxi/web` | Static website → `apps/web/out/` (plain HTML/CSS/JS, serve from any static host) |
| `npm run test -w @tamiltaxi/admin` | Admin unit tests (formatters, paging URLs, API helpers, JWT check, fare preview, H3 helpers, settings validation) |
| `docker compose up -d` | Postgres + Redis + API + admin panel |
| `docker compose up -d --build admin` | Rebuild and restart only the admin panel |
| `docker compose --profile tools up -d` | Also Adminer and Redis Insight |

Flutter is found via `$FLUTTER`, `PATH`, or `~/development/flutter` (`scripts/flutter.sh`).

---

## 4. Services and ports (Docker Compose)

| Service | Image | Host port (default) | Notes |
|---|---|---|---|
| postgres | postgres:17-alpine | 5432 | volume `postgres-data`, healthcheck `pg_isready` |
| redis | redis:7-alpine | 6379 (this machine uses **6380**, set in `.env`) | AOF on, volume `redis-data` |
| api | built from `apps/api/Dockerfile` | 3000 | runs `prisma migrate deploy` + seed, then `node dist/main.js`; healthcheck `/health` |
| admin | built from `apps/admin/Dockerfile` (`tamiltaxi-admin:local`) | 3001 (`ADMIN_PORT`) | Next standalone `node apps/admin/server.js`; talks to `http://api:3000/v1`; starts after api is healthy; healthcheck `/login` |
| adminer | adminer:5 (profile `tools`) | 8080 | DB browser |
| redis-insight | redis/redisinsight (profile `tools`) | 5540 | Redis browser |

API and admin images: multi-stage Node 24 alpine builds from the repo root (every workspace `package.json` is copied
so `npm ci` matches the lockfile), run as non-root `tamiltaxi`, `tini` as PID 1. The admin image is ~300 MB.

---

## 5. Environment variables

All actual keys, passwords and fingerprints live in `docs/tech-docs/credentials.local.md` (git-ignored; template:
`credentials.example.md`). App compile-time keys live in `/.dart-defines.json` (git-ignored; template
`.dart-defines.example.json`), passed automatically by `scripts/flutter.sh` to every `flutter run` / `flutter build`.


Root `.env` (Compose) is copied from `.env.example`; API local dev uses `apps/api/.env` (from `apps/api/.env.example`).
Never commit real `.env` files.

| Variable | Used by | Default | Notes |
|---|---|---|---|
| `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DB` | compose | tamiltaxi / tamiltaxi / tamiltaxi | |
| `POSTGRES_PORT`, `REDIS_PORT`, `API_PORT` | compose | 5432, 6379, 3000 | host ports |
| `DATABASE_URL` | API, Prisma | set by compose | `postgresql://…?schema=public` |
| `REDIS_URL` | API | set by compose | |
| `JWT_SECRET` | API | dev placeholder | ≥ 32 chars in production (`openssl rand -hex 32`) |
| `JWT_EXPIRES_IN` | API | 365d | how long a sign-in in the rider and driver apps lasts (each new one costs a WhatsApp or SMS code; was 30d until 9 Dec 2026). Blocked or deleted accounts are still signed out on their next request. Admin panel sign-ins last 30 days whatever this says (`ADMIN_TOKEN_TTL`) |
| `OTP_DEV_MODE` | API | true | true = demo: `DEV_OTP_CODE` signs in (and the code sent on WhatsApp or by SMS); without it any 6 digits except 000000 (not allowed in production). false = only the code sent (needs `WATX_API_KEY` or `STARTMESSAGING_API_KEY` in production) |
| `DEV_OTP_CODE` | API | empty (`.env.example`: 123456) | the only OTP that works in dev mode; **required** with `OTP_DEV_MODE` when `NODE_ENV=production`. Keep it secret on staging |
| `OTP_REVIEW_PHONES` | API | empty | store-review numbers (comma-separated, 10 digits or +91…): never sent a code, they sign in with `OTP_REVIEW_CODE`, in live mode too. Staging: the Play reviewer numbers `+919876500001` and `+919100000101` |
| `OTP_REVIEW_CODE` | API | empty | the 6-digit code review numbers sign in with (not 000000); **required** with `OTP_REVIEW_PHONES`. Staging: the same value as `DEV_OTP_CODE` |
| `CORS_ORIGINS` | API | `*` | comma-separated list in production |
| `SEED_ON_START` | API container | true | re-runs the idempotent seed on boot |
| `GOOGLE_MAPS_API_KEY` | API | empty | key 2 `tamiltaxi-server` (IP-restricted): Places (New), Geocoding, Routes; empty = local fallback |
| `GOOGLE_MAPS_API_KEY` (dart-define) | Flutter apps | empty | key 3 `tamiltaxi-app-services` (API-restricted only): the apps' direct Places/Geocoding/Routes calls; also switches the map to Google |
| `/.dart-defines.json` | `scripts/flutter.sh` (run/build) | absent | holds `GOOGLE_MAPS_API_KEY` for the apps |
| `MAPS_API_KEY` (`/.dart-defines.json`, else `apps/*/android/local.properties` or env) | Android manifest | empty | key 1 `tamiltaxi-android-maps` (package + SHA-1 restricted): Maps SDK for Android |
| `CARTO_KEY` (dart-define) | Flutter apps | built-in | CARTO basemap key (`?key=`), used when Google Maps is off |
| `ADMIN_PHONES` | API | empty (`.env.example`: 9000000001) | comma-separated phones that stay ADMIN **owners**: Team can't make them staff or remove them, and their panel sign-in (email + password) makes them owners again if someone changed that by hand; the API container reads it on start |
| `API_URL` | admin (server side only) | `http://localhost:3000/v1`; compose sets `http://api:3000/v1` | the browser never calls the API directly |
| `ADMIN_PORT` | compose | 3001 | admin host port |
| `API_HOST` / `ADMIN_HOST` | caddy (profile `https`) | `api.localhost` / `admin.localhost` | names Caddy serves with Let's Encrypt certificates; a comma-separated list serves several. Staging: `api.tamiltaxi.co.in, api.65-0-233-253.sslip.io` / `admin.tamiltaxi.co.in, admin.65-0-233-253.sslip.io` |
| `ADMIN_COOKIE_SECURE` → `COOKIE_SECURE` | admin container | false | `true` once served over HTTPS (session cookie gets `Secure`); outside compose, `NODE_ENV=production` sets Secure unless `COOKIE_SECURE=false` |
| `BACKUP_DIR` | API | empty | folder of database backups as the API sees it (staging: `/backups`, the host's `/opt/tamiltaxi/backups` mounted read-only in `docker-compose.prod.yml`); empty = Server health shows backups as not set up |
| `WATX_API_KEY` | API | empty | app.watx.in › API key (`watx_live_…`): login codes on WhatsApp, the first choice. Empty = codes go by SMS (or nowhere without `STARTMESSAGING_API_KEY`; dev mode logs them) |
| `WATX_OTP_TEMPLATE_PASSENGER` / `WATX_OTP_TEMPLATE_DRIVER` | API | `login_otp_passenger` / `login_otp_driver` | approved WhatsApp authentication templates (`en_US`, one variable: the code) |
| `STARTMESSAGING_API_KEY` | API | empty | app.startmessaging.com › API Keys (`sm_live_…`): login codes by SMS when WATX refuses or isn't set. Empty = no SMS |
| `SHARE_BASE_URL` | API | `http://localhost:3001` | public origin of the admin app, where live trip links point (`<SHARE_BASE_URL>/track/<token>`); staging: `https://admin.tamiltaxi.co.in` |
| `NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY` | admin (build time, client bundle) | empty | browser key for the **Maps JavaScript API** (must be enabled on the key). Local dev: `apps/admin/.env.local` (git-ignored, template `apps/admin/.env.example`). Docker: root `.env` `GOOGLE_MAPS_BROWSER_KEY` → build arg. Currently the `rido-app-services` key; restrict to HTTP referrers later (`tamiltaxi-admin-web`) |
| `NEXT_PUBLIC_GOOGLE_MAP_ID` | admin (build time, client bundle) | empty | **Map ID** (JavaScript, vector) in the browser key's Google Cloud project. Set: the admin maps take their look from the map style attached to it (our `TT_MAP_STYLES`, imported there) and draw each city's **boundary** (its Locality layer); empty: the built-in style, no boundaries. Local: `apps/admin/.env.local`; Docker: root `.env` `GOOGLE_MAP_ID` → build arg. Setup: "City boundary" in 6b |
| `NEXT_PUBLIC_GOOGLE_MAP_ID_NO_PLACES` | admin (build time, client bundle) | empty | a second Map ID, same as `NEXT_PUBLIC_GOOGLE_MAP_ID` but its style hides Google's places (`cloud-map-style-no-places.json`, Locality layer on too): the maps' **Places** switch (Layers menu, Heatmap). Empty: no switch. Docker: root `.env` `GOOGLE_MAP_ID_NO_PLACES` |

---

## 6. Backend (apps/api)

- **Modules:** core (config, Prisma, Redis, durable jobs, JWT guard, roles guard, validation pipe, error filter), settings, geo (H3),
  health, auth, users, places, maps, fares, drivers, kyc (identity check by hand, document expiry, 6c), trips (dispatch),
  realtime, support, admin.
- **H3 service areas:** each `City` stores its service area as H3 cells (`serviceCells`, default resolution 8 ≈ 0.74 km²
  per hex). `Zone`s group cells as SURGE (multiplier 1.0–1.5), DEMAND, NO_SERVICE or PICKUP_POINT. `GeoService.locate`
  (cached 30 s, invalidated on admin edits) decides serviceability, city, zones and the fare multiplier for any point.
  Bookings with a pickup or drop outside the hexes (or in a NO_SERVICE zone) are refused. Seed: Coimbatore, 1,519 cells
  (18 km) + 3 DEMAND zones. With no cities configured, everything is serviceable.
- **Per-city fares:** `CityFareRule` overrides the built-in rates per vehicle; the surge zone or `currentMultiplier`
  setting sets the multiplier, capped by `maxMultiplier` (autos' night fare: see "Night fare for autos" in 6f).
  `currentMultiplier` defaults to **1.0** (no markup; it was 1.1
  until 28 Sep 2026, which put "Peak 1.1x" on every trip). A value saved in admin Settings is an `AppSetting` row and
  overrides the default, so after deploying check Settings › Current multiplier on staging and set it to 1.0. The apps
  hide the "Peak time" line when the multiplier is 1.0.
  Formula (`fare-engine.ts`, same in the Dart engine and the admin preview): `total = max(minFare, floor((base +
  perKm·km + perMin·min) × multiplier))`, each line floored; the multiplier never applies to the minimum-fare top-up
  (since 28 Sep 2026; before, a short surged ride paid minFare × multiplier). Quotes cap the multiplier at the
  `maxMultiplier` setting.
- **Waiting charge (28 Sep 2026, like Namma Yatri's `countWaitingCharge`):** after the driver marks Arrived, the first
  `freeWaitMin` (setting, default 3) minutes are free; every started minute after that until the ride starts costs the
  vehicle's `waitPerMin` (built-in `fare-rules.ts`: bike 1, auto 1, cab 2, goods bike 1, 3-wheeler 2, mini truck 3,
  pickup 3, truck 4; per city `CityFareRule.waitPerMin`, null = built-in), capped at `waitMaxCharge` (setting, default
  ₹30). Every quote carries the terms (`freeWaitMin`, `waitPerMin`, `waitMaxCharge`) and `waitingCharge: 0`; they are
  stored with the trip's fare, so a later settings change doesn't touch booked trips. On `/start` the server computes
  it from `arrivedAt` to `startedAt` (`waitingCharge` in `fare-engine.ts`: 3:00 → ₹0, 3:01 → one minute, 5:30 → three)
  and stores it in the same guarded update as its own line: `fare.waitingCharge`, `fare.total` and `fareTotal` grow by
  it; the multiplier never applies to it (`subtotal + peakCharge + waitingCharge = total`). A retried start doesn't
  charge twice. Rides **and parcels** (same `/start` path; the passenger parcel app has no arrived screen, so only the
  driver sees the timer there). Old fares without terms use today's settings and rate. Shared cases in
  `fare_cases.json` → `waitingCases` (TS + Dart). Apps: P-15 and D-17 / D-21 (at the pickup) show `WaitingTimerChip`
  (tamiltaxi_ui: "Free waiting · 2:45 left", then "Waiting charge ₹3"); the fare breakdowns (P-11 / P-19 sheet, P-22 and its
  receipt, D-23b) show "Waiting charge" only when it is above 0; driver earnings trips carry `waitingCharge`; the
  driver's job fare is refreshed from the start response (D-19 collects the right amount). Admin: trip Fare card line,
  "Waiting ₹/min" column in Cities › Fares, Settings › Waiting charge. Migration `20260928180000_waiting_charge`.
- **Extra from the rider (30 Sep 2026, like Rapido's "+₹10"):** while a trip is SEARCHING the passenger can raise
  the fare: `POST /trips/:id/extra {amount}` = the extra **in all** (more than before, whole rupees, up to
  `maxExtra` = half the quote rounded to ₹10, at least ₹100; `extra-fare.ts`, steps offered +₹10 / +₹20 / +₹30). It is
  its own line: `fare.extra`, `fare.total` and `fareTotal` grow by it (guarded on SEARCHING and the old `fareTotal`, so
  two taps can't both add on the old total; 409 when the search ended). A "Book any" vehicle gets it on top of its own
  quote (`asVehicle`, and the alternatives list shows fares with it). Then `DispatchService.boosted`: the declined set
  is cleared (drivers who said no are offered it again), the driver holding the offer gets `trip.offer` again with the
  new fare and the time left, and the search restarts with its full time ([widen]). Driver push title: "New ride
  request · ₹50 + ₹20". Admin trip page: "Extra from the rider" line.
  Apps: P-12 (rides) and PP-07 (parcels), live, after 20 s without a driver show `AddExtraCard`
  (`apps/passenger/lib/common/add_extra_card.dart`): "No driver yet? Add a little extra", chips +₹10 / +₹20 / +₹30
  (only steps within the cap, `FareEngine.maxExtra`), then "Add ₹20 · ₹70 in all" sends it (two taps, never one);
  afterwards "₹20 extra added · Drivers now see ₹50 + ₹20. Add more?". P-12's sheet is capped at 75 % of the screen
  and scrolls. The fare on screen follows the trip's fare (`addExtra` response and SEARCHING socket updates). Fare
  breakdowns show "Extra you added" (P-11 / P-19 via `FareBreakdown`, P-22 and its receipt); drivers see it on the
  request card (§7c9) and as "Extra from the rider" in D-23b (earnings trips carry `extra`).
- **Settings (`AppSetting`):** currentMultiplier, maxMultiplier, autoNightMultiplier, autoNightStartHour,
  autoNightEndHour, searchRadiusKm, maxSearchRadiusKm, searchExpandSeconds,
  offerSeconds, offerFanOut, maxCandidates, maxReassigns, notMovingMinMin, notMovingEtaFactor, notMovingMinProgressM,
  notMovingRecheckMin, noShowWaitMin, freeWaitMin, waitMaxCharge, cancellationFeeEnabled, cancellationFee,
  cancelRateMinTrips, cancelRateNudge, cancelRateBlock, cancelBlockHours, cancelBlockRepeatHours, rankEnabled, rankWeightAccept, rankWeightCancel,
  rankMaxPenalty, rankIdleMaxBoost, rankIdleFullMin, rankMinOffers, stuckTripMinMin, stuckDurationFactor, pickupHardCapMin,
  batchWindowMs, useRoadEta, supportPhone,
  sosAdminAlert, stopRadiusM, stopMinutes, stopDedupeMin, deviationM, nightStartHour, nightEndHour, searchReminderEnabled,
  searchReminderDelayMin, routineReminderEnabled, routineMinTrips, routineLeadMin, reminderQuietStartHour, reminderQuietEndHour,
  reminderDailyCap (6k) (defaults in `settings.defaults.ts`, cached
  15 s). Dispatch reads radius, offer time, candidates, batch window and ETA source from here. See 6a for the free-app
  key.
- **Team: staff and roles (1 Nov 2026, migrations `20261101140000_admin_levels`, `20261101230000_staff_roles`):**
  every ADMIN is an **owner** (`User.adminLevel` OWNER: everything, and only owners manage the team) or **staff**
  (SUPPORT) holding a `StaffRole`: a name, a description, `permissions` and `isCityScoped`. Permissions
  (`core/auth/permissions.ts`, copied in the admin's `src/lib/permissions.ts`) are `<area>.view` / `<area>.manage`
  (manage includes view) for trips, drivers, riders, support, cities, engage, finance, settings and system, plus
  `exports` and `accounts.delete`. Routes say what they need: `@Needs(…)` on a handler (any one), `@NeedsArea(area)` on
  a controller (GET = view, others = manage), `@AnyStaff()` for shared reads (the cities list); `@OwnerOnly()` stays
  for the team and adding or deleting cities. `RolesGuard` refuses staff without the permission (403 "Your role
  doesn't allow this"); dashboard counts, search, settings and the cities list stay open to all staff. A city-limited
  role changes only `User.adminCityIds` (`assertCityAccess`). The role's permissions travel in the per-request account
  cache (`user:access:<id>` = `role|driverId|level|cities|permissions|scoped`); changing a role drops its members'
  entries, so changes apply on the next request. Team API (owners only, audited): `GET /v1/admin/team` (staff with
  role, cities, `email` (their panel sign-in, null = none yet), `lastSignInAt` (set at every sign-in) and
  `isServerOwner` for `ADMIN_PHONES`, plus the roles with member counts), `POST /v1/admin/team/staff {phone, email,
  password, name?, level, roleId?, cityIds?}` (makes the account when the phone has none; 409 if already on the team
  or another admin signs in with the email), `PATCH /v1/admin/team/staff/:userId` (also `email` / `password` to set or
  reset their sign-in, both for a first one; not your own), `DELETE /v1/admin/team/staff/:userId` (removing makes them
  a rider again, or a driver with a driver profile, and deletes their sign-in; never yourself, an `ADMIN_PHONES` number
  or the last owner), `GET|POST
  /v1/admin/team/roles`, `PATCH|DELETE /v1/admin/team/roles/:id` (409 while someone holds it). `GET /v1/admin/me` (any
  admin): level, role, permissions, cities and sign-in email; `PUT /v1/admin/me/login {currentPassword?, email?,
  newPassword?}` (any admin, audited): their own email and/or password, the current password needed once they have
  one (wrong: 400, so the panel keeps the session). The audit log stores every `*password*` body field as `[hidden]`. The migration made the roles **Support** (`support`) and **City admin**
  (`city-admin`, city-limited) and gave them to the support admins and city admins of the levels release. Admin:
  **Setup › Team** with **Staff** (Add staff by phone with a sign-in email and password, Sign-in to set or reset it,
  "Can't sign in yet" for admins without one, Access, Remove, last sign-in) and **Roles** (a View / Change grid
  per area, exports, deleting accounts, "Only their own cities"; a city-limited person's cities come from
  `components/common/city-picker.tsx`: search by city or state, grouped by state with "Pick all", picked ones as chips,
  built for hundreds of cities); the sidebar, tabs, palette and buttons follow
  `GET /admin/me` on every render (`lib/access-server.ts` `getAccess`), and `proxy.ts` sends staff from pages their
  role doesn't open to the Dashboard (the same call, cached 30 s per token). A person's own page links admins to Team;
  its role menu only switches rider / driver.
- **Admin API (`/v1/admin`, ADMIN role; a panel token from `POST /auth/admin/login`):** stats, live (online drivers + active trips), drivers
  (+ per-document KYC review, status), kyc queue, users (role, block/unblock → Redis `user:blocked:<id>` checked by the
  JWT guard), trips, passengers, plans, tickets, payments, cities / service-cells / zones / fares, announcements,
  settings, audit log, CSV exports (trips, drivers, payments), SOS queue (`/admin/sos`, 6d). Every admin POST/PUT/PATCH/DELETE is written to `AuditLog`.
  A service area is saved whole (`PUT /admin/cities/:id/service-cells`, up to 20,000 hexes ≈ 360 KB), so `main.ts`
  reads JSON bodies up to 512 KB, not Express's 100 KB, which failed for a big metro over ~5,600 hexes (10 Nov 2026).
- **Heatmaps:** trips store `pickupCell` / `dropCell` (H3 res 8, indexed). `GET /v1/admin/heatmap?metric=pickups|drops|unmet|fares
  &from&to&kind&vehicleKind&hourFrom&hourTo&resolution` aggregates per cell in SQL (hour filter in IST; resolution < 8
  rolls up to parent hexes). Demo data: `npm run seed:demo-trips -w @tamiltaxi/api` (~2,000 trips, ids `demo_…`;
  `-- --clear` removes them). `unmet` counts **missed** trips (below).
- **Missed trips** (`admin-missed.service.ts`, `MISSED_SQL`): a rider asked and got no driver. Either no driver was
  found (status `NO_DRIVERS`, or `CANCELLED` with code `NO_DRIVERS` after too many reassigns) or the trip was cancelled
  while still searching (`assignedAt` null, `cancelledAt` ≥ `searchFrom`, so a scheduled trip cancelled before its
  search is not one), except "Booked by mistake". `GET /v1/admin/missed?from&to&page&pageSize` (default the last 7
  days; bookings = trips except those still `SCHEDULED`): booked / missed / noDriver / gaveUp, the median minutes riders
  waited before giving up, 24 IST hours (booked, missed), vehicles and the top 8 pickup hexes with a miss, and a page of
  the missed trips (newest first) with the rider's phone, the minutes waited and `gotRideLater` (the rider got a driver
  on a trip booked within 3 hours after). `GET /admin/stats` → `trips.missedToday`.
- **Public geo:** `GET /v1/cities`, `GET /v1/cities/:id/service-area` (cells + zones for the apps), `GET /v1/geo/check`,
  `GET /v1/announcements?audience=&cityId=`, `GET /v1/promos` and `GET /v1/promos/:id/image` (6j).
- **API prefix:** `/v1` (health endpoints unprefixed). Endpoint list: see README "Backend".
- **App APIs added 26 Sep 2026 (mobile go-live):**
  - `GET /trips/active` (the caller's unfinished trip, to restore either app after a restart), `GET /trips/offer`
    (driver: the request currently offered, for when the socket missed `trip.offer`).
  - **Driver position in the rider's trip reads (6 Oct 2026, SD-5):** `GET /trips/:id` and `GET /trips/active` add
    `driverLocation: {lat, lng, at, hdg} | null` for the passenger while a driver is on the trip (assigned, arrived,
    in progress, picked up), from `driver:alive`; never for drivers, never in pushes. The rider app feeds it to the
    map like a `trip.location`, so after a restart or a reconnect (and on every 8 s poll while the socket is down) the
    car shows at once; a fix older than the one shown is ignored.
  - `GET|POST /trips/:id/messages` in-trip chat (Redis list `trip:chat:<id>`, 24 h, ≤ 200 messages; pushed as
    `trip.message` on the trip room).
  - **"Book any" (27 Sep 2026, like Namma Yatra):** `GET /trips/:id/alternatives` (passenger, while SEARCHING): other
    vehicles of the same kind (ride / goods) with free drivers within `maxSearchRadiusKm`, cheapest first:
    `{vehicleKind, quote, driversNearby, nearestKm}`, priced on the booked route. `POST /trips/:id/also {vehicleKind}`
    adds one (≤ 3; stored in `Trip.alsoKinds` + `alsoFares`), searches again at once without cutting an open offer and
    restarts the search time. A driver of an added vehicle sees and accepts the trip as their vehicle at its fare
    (`asVehicle`); accept rewrites `vehicleKind` / `fare` / `fareTotal`.
    Passenger app (P-12 Finding your driver): after 15 s of searching it asks for alternatives every 10 s and shows
    "Taking a while? Add another vehicle" (vehicle, drivers nearby, km, fare, Add); the title becomes "Finding a nearby
    bike or auto…". On assignment the ride takes the trip's vehicle and fare from the server. Rides only for now
    (parcels have the API but no UI yet).
  - Trips include `driver.user` and `passenger` (name, phone) for both sides; the **OTP is hidden from drivers** in
    offers, trip reads, history and every driver step response (accept / arrived / start / complete / cancel; before
    28 Sep 2026 the accept and arrived responses carried it, so a driver could start without the rider).
  - `trip.offer` payload: `{ trip, passenger: {name, phone}, pickupKm, pickupEtaMin, expiresInSeconds }`.
  - `PATCH /drivers/me` (name, gender, work type, vehicle model/colour, plate, UPI, `cityId`: the service city, also on `POST /drivers`; an active city only, checked when it changes), `GET /drivers/me/earnings?period=today|week|month` (booked and meter trips; meter ones `isMeter: true`), `POST /drivers/me/meter-trips` (a finished meter trip, D-42; idempotent by the phone's `clientId`)
    (today in 2-hour buckets, 7 days, 4 weeks; commission saved = 30 % of fares; online hours from Redis
    `driver:online_since:<id>` / `driver:online_secs:<id>:<IST day>`, 40 days).
  - `GET` / `PUT /drivers/me/booking-preferences` (`{maxPickupKm 0.5–10, minTripKm 1–50, maxTripKm 1–100, goTo {lat,
    lng, name}, stayIn {lat, lng, name, radiusKm 1–20}, parcels, areas [{name, lat, lng}] ≤ 6}`, null clears one;
    stored in `Driver.bookingPrefs` JSON, see §7c8). The GET also returns `rentals`, `outstation` and `pauses`.
  - `PUT /drivers/me/services/:service` (`parcels | rentals | outstation | shifting`; `{on, pauseMinutes 5–1440 | null,
    reason ≤ 40, helpers}`): Services, see §7c8. 400 for a service the driver's vehicle doesn't have.
  - `GET /fares/rate-card?lat&lng` (public): every vehicle's in-town rates in that city (else built-in), waiting,
    peak cap, cancellation fee (null while off), the autos' night fare `autoNight: {multiplier, startHour, endHour}`
    (null while off) and the up-front prices: the driver app's Rate card.
  - `POST /drivers/me/documents/:type` is **multipart** (`file`: JPG/PNG/WebP/PDF ≤ 8 MB) → **S3**
    `s3://tamiltaxi-uploads-025540956707/kyc/<uuid>.<ext>` when `S3_BUCKET` is set (production), else local disk
    (`UPLOAD_DIR`, Docker volume `uploads`, dev) → `KycDocument.fileUrl` = file name. Admins read it via
    `GET /v1/admin/files/:name` (streams from S3; files saved on disk before the switch are still found), proxied by
    the admin panel at `/files/:name` (never public). `FileStorageService` in `core/storage`.
  - **Arrival / drop check:** `POST /trips/:id/arrived` and `/complete` take `{lat, lng, farReason}`. **Position
    (28 Sep 2026):** the server's last GPS fix wins when it is under 30 s old (`SERVER_FIX_MAX_AGE_MS`,
    `positionForCheck`), so a faked body can't pass the check; the body's `lat/lng` is used only without a fresh
    server fix (stream down), then a stale server fix. Farther than `arrivalRadiusM` (250 m) from the pickup or `dropRadiusM` (400 m) from
    the drop without a reason → **422 `TOO_FAR`** `{message, details: {stop, distanceM, radiusM, reasons}}`; with a
    reason it proceeds and stores `arrivedDistanceM` / `arrivedFarReason` / `endDistanceM` / `endFarReason` on the trip
    (admin trip page shows them). Parcels: the delivery OTP is checked first. Unknown position → not enforced.
    Errors may carry `code` / `details` (global filter); apps read them as `ApiException.code` / `.tooFar`.
  - **Guarded status changes (28 Sep 2026):** arrived / start / complete / cancel update with
    `updateMany where {id, status: <checked status>}` (like accept), so a cancel can't overwrite a ride the driver
    started at the same moment (the loser gets 409, or cancel re-checks and 400s). Retrying a step that already went
    through (double tap, lost response) returns the trip (200). Complete counts `Driver.ridesCount` in the same
    transaction as the guarded update (a double tap counts once). Cancel / complete free the driver
    (`driver:busy`) only while it still points at that trip. Cancelling a cancelled trip returns it.
  - **Driver rating (28 Sep 2026):** `POST /trips/:id/rate` sets `Trip.rating` only while it is empty (guarded
    update; second rating → 409) and, in the same transaction, adds to `Driver.ratingSum` / `ratingCount`;
    `Driver.rating` = sum / count (2 decimals; 5 until the first rating). Before, it was averaged over `ridesCount`,
    which counts unrated rides. Migration `20260928120000_driver_rating_sum` backfills from rated trips.
  - **How the rider paid (5 Oct 2026):** `POST /trips/:id/payment {mode: CASH | UPI}` (the trip's driver, only once
    it is `COMPLETED` / `DELIVERED`, else 400) stores `Trip.paymentMode`, which the rider's receipt (P-22), the
    driver's earnings (D-23 / D-23b) and the admin trip lists show. The same mode again is a no-op; another one
    corrects a wrong tap. No push: no money moves through Tamil Taxi. The driver app sends it from D-19 / D-22b
    "Received cash" / "Received on UPI" (`LiveJobs.recordPayment`) before going back online: offline it stays on
    D-19 to tap again; an API refusal moves on. Before this every live trip stayed `CASH` (the booking default).
  - **One ride OTP per rider (6 Oct 2026, Rapido style):** every ride a rider takes themselves starts with the same
    4-digit code, `User.rideOtp`, made at their first booking (`RideOtpService.forRider`, crypto random 1000–9999) and
    copied to `Trip.otp`, so riders learn it and needn't open the app at the car. The owner chose speed over a new code
    per ride; see `system-design-notes.md`. Parcels (the receiver's code) and rides booked for someone else
    (`rider`) still get a one-time code, so the rider's own code is never passed on. Overheard → an admin changes it:
    `POST /v1/admin/users/:id/ride-otp {otp?: 4 digits, not starting with 0}` → `{rideOtp}` (random when left out;
    audited); the rider's own rides that haven't started (scheduled … arrived) move to it and their app gets
    `trip.updated`. Admin: user page › Profile › Ride OTP › Change. `GET /me` returns `rideOtp`; account deletion clears it.
    Before this every trip had its own random code.
  - **Trip OTP tries (28 Sep 2026):** the 4-digit ride OTP (`/start`) and parcel delivery OTP (`/complete`) allow
    5 tries a minute per trip (`TripOtpGuard`, counted before the compare; the right OTP resets it). Wrong →
    400 `WRONG_OTP` `{details: {triesLeft}}`; the 5th wrong try and any try while locked → **429 `OTP_LOCKED`**
    "Too many wrong OTPs. Ask the rider (receiver) to read it again in a minute" `{details: {retryInSeconds}}`.
    Driver app (D-17 / D-22a): shows the message and keeps the button off until then (`OtpLockout`).
  - **Structured cancellations (28 Sep 2026, like Namma Yatri's `CancellationReason`):** `POST /trips/:id/cancel`
    takes `{code, note?}`; `code` is a `CancelCode` the caller's side may use (`trips/cancel-codes.ts`), anything else
    becomes `OTHER`. Passenger: `CHANGED_MIND`, `DRIVER_TOO_FAR`, `DRIVER_ASKED_TO_CANCEL`, `WAIT_TOO_LONG`,
    `BOOKED_BY_MISTAKE`, `OTHER`. Driver: `PASSENGER_NO_SHOW`, `PASSENGER_UNREACHABLE`, `PASSENGER_ASKED_TO_CANCEL`,
    `VEHICLE_ISSUE`, `TOO_FAR`, `BUTTERFLY_MISMATCH` (was the reason text `Rider is not a woman`), `OTHER`. System:
    `NO_DRIVERS`, `DRIVER_NOT_MOVING`, `STUCK`. **Backward compatible:** an old app sending only `{reason}` gets its
    text mapped to the code (unknown text → `OTHER`) and kept as the note. The trip stores `cancelledBy`
    (`PASSENGER` / `DRIVER` / `SYSTEM` / `ADMIN`), `cancelCode`, `cancelledAt` and the note in `cancelReason`;
    `NO_DRIVERS` trips get `SYSTEM` / `NO_DRIVERS`. Every cancel also writes a `TripCancellation` row (trip,
    driver, passenger, by, code, note, `fromStatus`, `reassigned`, `isDriverFault`; indexed by driver and passenger
    + time) for cancellation rates: `isDriverFault` = the fault verdict is DRIVER (see "Cancellation fault verdict";
    before it, a driver's cancel except `PASSENGER_NO_SHOW` / `BUTTERFLY_MISMATCH`, or the system's
    `DRIVER_NOT_MOVING`). Migration `20260928140000_structured_cancellations`
    backfills `cancelledBy` / `cancelCode` / `cancelledAt` from the old reason texts and history rows for old cancels.
    `Trip.arrivedAt` is set on "Arrived". Apps: S-03 / D-16 / D-17 send codes (`CancelCode` in tamiltaxi_data, with the
    sheet labels and per-side lists); admin trip page shows who / why / when, the note, every cancellation and the
    arrival time; the trips CSV has the new columns. The Butterfly-for-others report count uses the code.
  - **Cancellation fault verdict (28 Sep 2026, like Namma Yatri's `CancellationFault` / `CancellationSignals`):**
    every `TripCancellation` row stores `fault` (`CancelFault`: `DRIVER` / `PASSENGER` / `NONE` / `SHARED`),
    `faultRule` (the name of the deciding rule) and `signals` (JSON: `by`, `code`, `fromStatus`, `hasDriver`,
    `isArrived`, `waitedSec`, `sinceAcceptSec`, `atAcceptM` / `nowM` = straight-line metres from the driver to the
    pickup at accept / at the cancel from their last fix, `isMovingAway` = ≥ 300 m farther than at accept,
    `noShowWaitMin`, `freeWaitMin`). One pure function (`trips/cancel-fault.ts` `faultVerdict`, first match wins):
    nobody accepted yet / `NO_DRIVERS` → NONE; system `DRIVER_NOT_MOVING` → DRIVER, `STUCK` → DRIVER before
    arrival, SHARED after, other system → NONE; admin → NONE; driver: `BUTTERFLY_MISMATCH` and `PASSENGER_NO_SHOW`
    → PASSENGER, after waiting the no-show time with `PASSENGER_UNREACHABLE` / `PASSENGER_ASKED_TO_CANCEL` → SHARED,
    anything else (before or after arrival) → DRIVER; passenger: driver moving away (not arrived) → DRIVER, within
    2 min of accept (`EARLY_CANCEL_SEC`) → NONE, after arrival with ≥ `freeWaitMin` waited → PASSENGER (sooner →
    SHARED), `DRIVER_ASKED_TO_CANCEL` → SHARED (word against word), `WAIT_TOO_LONG` / `DRIVER_TOO_FAR` → NONE, else
    (changed their mind while the driver drove) → PASSENGER. `isDriverFault` = fault DRIVER. Thresholds are code
    constants. Migration `20260928190000_cancellation_fault` backfills old rows from `isDriverFault` (DRIVER) and the
    no-show / Butterfly codes (PASSENGER), rule `backfill`, no signals. Admin: the trip page's Cancellations list shows
    the verdict, rule and signals; the trips list shows the fault under a cancelled trip's status.
  - **Cancellation fee (28 Sep 2026, like Namma Yatri's `CancellationDues`; OFF by default):** settings
    `cancellationFeeEnabled` (default **false**: the owner hasn't decided the policy, rides are cash and there is no
    settlement between drivers) and `cancellationFee` (default ₹10). While on, a cancellation whose verdict is
    PASSENGER after the driver had arrived and waited at least `freeWaitMin` (`trips/cancellation-dues.ts`
    `cancellationDueAmount`: e.g. rule `passenger_after_wait`, or a driver's `PASSENGER_NO_SHOW`) writes a
    `CancellationDue` (passenger, cancelled trip, `cancellationId`, `owedToDriverId` = the driver who waited,
    `amount`, `status` PENDING) in the same transaction as the cancellation row. The passenger's next **ride** that
    completes while the setting is on gets every PENDING due as one fare line `previousCancellationFee` (`fare.total`
    and `fareTotal` grow; not in the quote at booking) and the dues become APPLIED with `appliedTripId` in the same
    transaction as the guarded completion (a due taken meanwhile rolls it back → 409, the retry recounts). That
    ride's driver collects it in cash (the driver app refreshes the job fare from the complete response, so D-19 shows
    it). No settlement: `GET /v1/admin/cancellation-dues?status=PENDING|APPLIED&page` (passenger, owed-to driver,
    cancelled trip, the ride and driver that collected it, `totals.pending` / `totals.applied`) feeds admin Finance ›
    Cancellation fees. Apps show "Previous cancellation fee" on the fare breakdowns, P-22 / receipt and D-23b (driver
    earnings trips carry `previousCancellationFee`); admin trip page shows the line. Settings › Cancellation fee.
    Migration `20260928200000_cancellation_dues`.
  - **Driver cancellation rate: nudge and temporary pause (28 Sep 2026, like Namma Yatri's `nudgeOrBlockDriver` /
    `UnblockDriver` / `DriverBlockTransactions`; `trips/cancel-rate.ts`, `trips/driver-blocks.service.ts`):** after
    every cancellation judged DRIVER (the driver's own, or the system's not-moving reassign) the rate is recomputed:
    driver-fault `TripCancellation` rows ÷ assigned trips (trips they hold with `assignedAt` in the window + trips taken
    off them, `reassigned` rows) over a sliding **7 days**, starting no earlier than the end of their last pause (so
    counting restarts after one). Cached in Redis `driver:cancel-rate:<id>` (5 min, dropped on each cancel). Settings:
    `cancelRateMinTrips` 5 (fewer assigned trips → not judged), `cancelRateNudge` 0.3, `cancelRateBlock` 0.5,
    `cancelBlockHours` 24, `cancelBlockRepeatHours` 72 (when another pause started in the last 7 days).
    - **Nudge** (≥ 0.3): push "You've cancelled X of your last Y rides" (at most once a day,
      `driver:cancel-nudged:<id>`), and the driver app's Home banner from `GET /v1/drivers/me/cancel-rate`
      (`{since, cancelled, assigned, rate, level: OK | NUDGE | BLOCK, blockedUntil, minTrips, nudgeAt, blockAt,
      blockHours, message: {title, body}}`).
    - **Pause** (≥ 0.5, not already paused): a `DriverBlock` row (`reason` CANCELLATION_RATE, `fromAt`, `untilAt`,
      `details` {cancelled, assigned, rate, since}, `liftedBy` / `liftedAt`) and `Driver.blockedUntil`; the driver is
      set offline, removed from the H3 index, their online session ends, `driver:state` is invalidated, Redis
      `driver:tblock:<id>` (PX until the end) makes dispatch skip them, socket `driver.blocked {until, title, body}` +
      push. `POST /drivers/me/online` while paused → **403 `DRIVER_TEMP_BLOCKED`** "You cancelled too many rides, so
      you can't go online until 3:40 pm, 29 Sept" `{details: {until}}` (ISO time). A durable job `driver.unblock`
      (id = driver id, payload `{blockId}`) runs at `untilAt`: clears `blockedUntil` (only if it is still that
      pause), the Redis flags and `driver:state`, socket `driver.unblocked`, push "You can go online again".
    - **Admin:** the driver page shows the 7-day rate, a Pauses card (history) and **Lift pause** (`POST
      /v1/admin/drivers/:id/lift-block` → the block with `liftedBy` = the admin's user id, `liftedAt`; 409 when not
      paused; cancels the job; audit logged like every admin POST). `GET /admin/drivers/:id` adds `blocks` and
      `cancelRate`. Settings › Driver cancellations. The driver page also shows **Offers (7 days)** from `GET
      /v1/admin/drivers/:id/offer-stats` → `{days, offered, accepted, declined, ignored, cancelled, acceptRate,
      isRanked, minOffers}` (the ranking counters). Settings › Driver ranking.
    - **Passengers are never paused:** `GET /admin/users/:id` adds `cancelRate` (last 30 days: `booked` trips,
      `cancelled` by them, `atFault` = verdict PASSENGER, `rate`, `faultRate`), shown on the admin user page.
    - Driver app: D-13 banner (warning at NUDGE; "You're paused until …" with Details while paused), the 403 opens
      S-10b (S-10 with `pausedUntil`: "You're paused until 3:40 PM tomorrow", why, Contact support; route
      `/account-paused?until=`), `driver.blocked` while online takes the app offline with a notice. Migration
      `20260928210000_driver_blocks`.
  - **Reassign on driver cancel (28 Sep 2026, like Namma Yatri's `reAllocateBookingIfPossible`):** a driver cancel in
    `DRIVER_ASSIGNED` / `DRIVER_ARRIVED` no longer ends the trip (`TripsService.dropTrip`): a guarded update puts it
    back to `SEARCHING` (transitions allow both → SEARCHING), clears `driverId` / `assignedAt` / `arrivedAt` / the
    arrival check, increments `Trip.reassignCount`, records a `TripCancellation` (`reassigned: true`), frees the
    driver, adds them to `dispatch:<id>:declined` (never offered it again), restarts the search time
    (`dispatch:<id>:since`) and re-runs dispatch (`DispatchService.restart`). The update (`trip.updated`, SEARCHING)
    also goes to the driver's room; the driver's response is the trip (no OTP). Passenger push "Finding you another
    driver"; the app shows S-02 ("… had to cancel. We're finding you another driver", same fare) until someone
    accepts (PP-07 again for parcels, with a notice). After `maxReassigns` (setting, **default 2**) drops, the next
    driver cancel ends the trip: `CANCELLED`, `cancelledBy SYSTEM`, `cancelCode NO_DRIVERS` (the history keeps the
    driver's code); passenger push/notice "Your driver couldn't make it and no other driver is free". A
    `BUTTERFLY_MISMATCH` cancel still ends the trip (the booking itself was wrong). Not handled: a "Book any" trip
    taken by an added vehicle keeps that vehicle when it searches again (the booked kind was overwritten on accept).
  - **Trip timeouts (28 Sep 2026, durable jobs, `trips/trip-timeouts*.ts`, like Namma Yatri's allocator jobs):**
    scheduled by `TripsService`, run by `TripTimeoutsService`; each handler first checks the trip is still in that
    step with that driver (stale jobs do nothing), and every cancel / reassign / completion clears the trip's jobs.
    - `trip.pickup-progress` (on accept, at max(`notMovingMinMin` 3, `notMovingEtaFactor` 1.5 × pickup ETA) min):
      still DRIVER_ASSIGNED and not `notMovingMinProgressM` (150 m) closer to the pickup than at accept
      (`Trip.acceptDistanceM`, straight line; no fresh GPS = not moving) → socket `trip.nudge` `{tripId, kind:
      NOT_MOVING, title, message}` + push "Are you on the way?", re-checked after `notMovingRecheckMin` (2) min; the
      second failed check reassigns as `SYSTEM` / `DRIVER_NOT_MOVING` (counts against the driver) and tells the
      driver. A driver who made progress isn't checked again (the cap below still applies).
    - `trip.no-show` (on arrived, at `Trip.noShowAt` = arrivedAt + `noShowWaitMin` 5): nudge the driver
      (`NO_SHOW_ALLOWED`: they may cancel as "Passenger didn't come", no fault) and push the passenger "Your driver is
      waiting". A driver cancel with `PASSENGER_NO_SHOW` before `noShowAt` (or before arriving) → **400
      `NO_SHOW_TOO_EARLY`** `{details: {retryInSeconds}}`; after it the trip is CANCELLED (never reassigned).
    - `trip.stuck` (on start, at max(`stuckTripMinMin` 120, `stuckDurationFactor` 4 × estimated min)): still
      IN_PROGRESS / PICKED_UP → `Trip.needsReview = true` + `reviewNote`, driver nudged (`END_TRIP`). Never completed
      automatically. Admin: "Needs review" filter on Trips (`GET /admin/trips?review=true`), a note on the trip page and
      "Mark reviewed" (see "Fare sanity flags").
    - `trip.pickup-cap` (on accept, at `pickupHardCapMin` 60): still not started → CANCELLED by `SYSTEM` / `STUCK`,
      driver freed and told; passenger push "It didn't start in time".
    Driver app: `trip.nudge` shows as a notice (`LiveJobs.nudges`); a `trip.updated` SEARCHING for its job (taken
    off) or a system cancel ends the job with its own notice (`jobEndedNotice`); D-17 has "Passenger didn't come?"
    counting down to `noShowAt` (`NoShowButton`), then cancels with `PASSENGER_NO_SHOW`. All settings are in admin
    Settings › Trip timeouts. Migration `20260928160000_trip_timeouts` (`noShowAt`, `acceptDistanceM`,
    `needsReview`, `reviewNote`).
  - Global JWT/roles guards now skip non-HTTP contexts: sockets authenticate on connect. (Before this, `trip:join` and
    `driver:location` crashed in the guard, so live tracking never reached passengers.)
- **Durable jobs (28 Sep 2026, `core/jobs`, like Namma Yatri's `lib/scheduler`):** `JobsService.schedule(kind, id,
  runAt, payload?)` / `cancel(kind, id)` / `scheduledAt(kind, id)`; modules `register(kind, handler, {maxAttempts = 3,
  backoffMs = 5000})` in `onModuleInit`. Stored in Redis: sorted set `jobs:due` (member `kind|id`, score = run time in
  epoch ms) + hash `jobs:data` (payload, failed attempts). One entry per kind + id (scheduling again replaces it).
  Every instance polls once a second; a Lua script claims due jobs atomically and **leases** them (score moved 60 s
  ahead) so a process that dies mid-run lets the job run again instead of losing it; finish / retry only act while the
  lease is still theirs (a handler may schedule its own key again). A throwing handler is logged and retried with
  backoff `backoffMs × 2^(n-1)`, then dropped with an error log. No BullMQ / extra dependency. Kinds in use: the trip timeouts
  (`trip.pickup-progress`, `trip.no-show`, `trip.stuck`, `trip.pickup-cap`, see "Trip timeouts"), `offer.expire` (an offer's `offerSeconds` timeout, payload `{driverId}`) and `dispatch.research` (search again 4 s
  after the queue ran out); both are cancelled when the search stops. Before, these were in-memory `setTimeout`s and an
  API restart lost every open offer until the 15 s sweep. `runDue(now)` runs due jobs directly (tests).
- **Database (Prisma):** User, EmergencyContact, SavedPlace, Place, Driver, KycDocument, IdentityVerification, Trip, TripCancellation, CancellationDue, DriverBlock,
  SupportTicket. Money in whole rupees (Int). Migrations in `apps/api/prisma/migrations`.
- **Redis keys:**

| Key | Purpose | TTL |
|---|---|---|
| `otp:code:<phone>`, `otp:attempts:<phone>`, `otp:sends:<phone>` | OTP + limits (5 sends / 15 min, 5 attempts per phone; per IP, as signing in has no user yet: 50 sends and 100 checks / 15 min, `LIMITS.authOtp` / `authVerify`) | 5–15 min |
| `rl:otp:checks:global:<n>`, `rl:otp:failures:global:<n>`, `otp:lock:global` | Sign-in brake: codes checked and codes wrong across all phones in 10-min window n; more than 50 wrong that are also over half of those checked pause every verify for 10 min (`OTP_PAUSED`), so a launch rush with a few typos doesn't | 10 min |
| `h3:drv:<VEHICLE_KIND>:<cell>` | Online drivers per H3 cell (res 8) | – |
| `driver:cell:<driverId>` | The driver's current kind + cell (to move between sets) | – |
| `h3:seen:<res7cell>` | Sorted set: drivers last heard from in each demand hex (score = server time of the last fix), kept after they go offline; live surge counts them as supply for `demandWindowMin` | 3 h |
| `driver:area:<driverId>` | The driver's last demand hex (res 7), kept past going offline, so a move takes them out of the old `h3:seen` set | 3 h |
| `dispatch:pending`, `dispatch:lock` | Bookings waiting for the next batch; batch lock | – / batch window |
| `eta:<road\|est>:<cellA>:<cellB>` | ETA minutes between hex centres | 10 min |
| `driver:alive:<driverId>` | Heartbeat `lat,lng,epochMs`; stale drivers are skipped | 90 s |
| `driver:lastfix:<driverId>` | The newest live GPS fix `lat,lng,epochMs`, written with `driver:alive` but kept after going offline: "Last location" on the admin user and driver pages (`lastLocation` in `GET /admin/users/:id` and `/admin/drivers/:id`, `drivers/last-location.ts`); deleted with the account | 30 days from the last fix |
| `rider:lastpin:<userId>` | The point the rider app last asked `GET /drivers/nearby` about (every 15 s while a map is open: the phone's GPS on Home unless the pin was moved, rounded to ~110 m by the app), `lat,lng,epochMs`: the rider's "Last location" on the admin user page; deleted with the account | 30 days from the last call |
| `riders:seen` | Sorted set of rider ids, score = when `rider:lastpin` was last written (epoch ms), written in the same transaction and trimmed to the last 24 h on each write: the admin Live map's riders (`GET /admin/live/riders?minutes=` (1 to 1,440, default 60; `riders.view`), newest first, at most 1,000, each with its `rider:lastpin`; `ridersSeen` in `drivers/last-location.ts`, 7 Dec 2026); a rider leaves it with the account | entries 24 h |
| `driver:state:<driverId>` | `online\|vehicleKind\|blocked` (e.g. `1\|BIKE\|0`) for the GPS path, so no database read per fix (`core/driver-state`). Written on go online / offline; dropped when an admin changes the driver's status or blocks / unblocks the user, on KYC status changes and profile edits; a miss reads the database | 60 s |
| `driver:quiet:<driverId>` | Taken offline by the quiet-driver sweep (no GPS for 10 min); the app's next fix brings the driver back online. Deleted on any other going offline | 1 day |
| `driver:busy:<driverId>` | Active trip id; claimed with SET NX on accept (one trip per driver), freed by compare-and-delete | 6 h, refreshed by each GPS update; a stale one is cleared on go-online |
| `drv:stats:<driverId>:<yyyymmdd>` | Offer counters for ranking (`o` offered, `a` accepted, `d` declined, `i` ignored, `c` driver-fault cancel after accept), UTC day | 8 days |
| `drv:lastTripEnd:<driverId>`, `drv:onlineSince:<driverId>` | Epoch ms; the idle bonus in ranking waits from the later one | 1 day |
| `user:blocked:<userId>` | Blocked by an admin (checked on every request) | until unblocked |
| `driver:tblock:<driverId>` | Paused for too many cancellations (value = end, epoch ms); dispatch skips these drivers | until the pause ends; deleted when it is lifted |
| `driver:cancel-rate:<driverId>` | Cached `GET /drivers/me/cancel-rate` stats | 5 min; deleted on each of their cancellations |
| `driver:cancel-nudged:<driverId>` | A cancellation-rate nudge push was sent (one a day) | 24 h |
| `dispatch:<tripId>:queue`, `dispatch:<tripId>:offers`, `dispatch:driver:<driverId>:offers` | Nearest-driver queue; the drivers the trip is offered to right now (sorted set, score = when each offer closes: `offerSeconds` + 5 s); the requests open for a driver (sorted set, at most `maxOpenOffers`, claimed by a Lua script) | 10 min / 15 min / until the last offer closes |
| `dispatch:<tripId>:searchlog`, `dispatch:<tripId>:skiplog:<driverId>:<outcome>` | Dispatch log: the last `TripSearch` row and what it found (`<row id>\|<radius>\|<in range>\|<eligible>`, to fold repeats); a skip of that driver already logged | 15 min; the search log key is deleted when the search ends |
| `trip:phase:<tripId>` | Which part of the trip GPS is recorded for: `p` (to the pickup, set on accept) or `t` (ride / delivery, set on start) | 12 h; deleted when the trip ends, is cancelled or reassigned |
| `trip:pts:<tripId>` | Breadcrumbs: list of `ts,lat,lng,acc,mock,phase` (fixes with `acc` > 50 m left out; at most 6,000) | 12 h, same |
| `trip:ptmeta:<tripId>` | Hash: `mock` (mock-location fixes seen), `inaccurate` (fixes dropped for accuracy) | 12 h, same |
| `trip:chat:<tripId>` | In-trip chat messages | 24 h |
| `jobs:due`, `jobs:data` | Durable jobs: `kind\|id` → run time (sorted set) and payload (hash), see "Durable jobs" | until run / cancelled |
| `trip:otp-tries:<tripId>` | Ride / delivery OTP tries this minute (5 allowed) | 60 s from the first try |
| `driver:online_since:<id>`, `driver:online_secs:<id>:<day>` | Online session start; online seconds per IST day | – / 40 d |
| `maps:rg3:*`, `maps:rt3:*`, `maps:tt:*`, `eta:road:<mode>:*` | Google response cache: reverse geocode with its `landmark` (~11 m grid), fare routes (`vehicleStopover` stops, shortest of `computeAlternativeRoutes`, `TRAFFIC_AWARE`, ~11 m grid; kept 6 h so a quote and its booking price the same route), the fare route's traffic-aware minutes (`maps:tt:<mode>:<from>:<to>`, **15 min**, then one Pro call refreshes the minutes only), ETAs (`maps:rt3:DRIVE:eta:*` from single lookups, and `eta:*` also filled by the Route Matrix, cell centres, no stopover, no path, `TRAFFIC_UNAWARE`). Autocomplete and Place Details are **not** cached (Places terms allow storing only place IDs; Place Details also ends the session so keystrokes aren't billed singly) | 30 d / 6 h / 15 min / 10 min |

- **Dispatch (Uber-style matching, see owner ref "How Uber finds your driver"; Rapido-style offers since 10 Oct 2026):**
  1. Drivers are indexed by H3 cell (res 8) in Redis sets `h3:drv:<kind>:<cell>`; no distance scan over all drivers.
  2. A booking waits in a batch window (`batchWindowMs`, default 2 s; Redis lock so one instance runs each batch).
  3. Candidates = pickup hexagon, then ring 1 (the six neighbours), ring 2… up to the current radius, stopping once
     enough drivers are found; busy and stale drivers are skipped. **Widening radius (27 Sep 2026):** the radius
     starts at `searchRadiusKm` (5 km) and grows linearly to `maxSearchRadiusKm` (15 km) over `searchExpandSeconds`
     (45 s) while nobody accepts (`search-radius.ts`), for the booked vehicle and any added ones ("Book any").
     **Parcel on bike (30 Sep 2026, like Rapido):** a goods-bike parcel also searches the `BIKE` and `SCOOTY`
     indexes; two-wheeler drivers whose Parcels service is off or paused are left out. **Parcel on Auto** (3 Oct 2026,
     `AUTO_PARCEL`) searches `AUTO` (only autos that switched Parcels on: off by default) and `THREE_WHEELER`
     (`vehicle-match.ts`, `TripDriversService`, which the vehicle list's pickup ETAs and "Book any" use too).
     **Parcel on Scooty** (18 Oct 2026, `SCOOTY_PARCEL`) searches `SCOOTY` only (Parcels on). A driver of another
     vehicle takes a trip as the added vehicle they serve (`servedAs`, `asVehicle`): a bike driver on a parcel at the
     goods-bike fare, a scooter at the goods-bike or Parcel on Scooty fare; a goods-bike driver never gets passengers. Scooters also take Bike rides (see 6f).
  4. Candidates are ranked by **road ETA**, not straight-line distance (`EtaService`: Google Routes when
     `useRoadEta` and a key are set, else a 20 km/h × 1.3 estimate), cached per H3 cell pair for 10 min so all
     drivers in one hexagon share one lookup. All candidates go through `EtaService.minutesMany` together: learned
     speed → `eta:road:<mode>:<a>:<b>` cache → **one** `computeRouteMatrix` call for every missing cell (origins =
     the cells' centres, destination = the pickup cell's centre, ≤ 49 origins per call) → estimate for elements
     Google left out or marked `ROUTE_NOT_FOUND`. P-10's `withPickupEta` does the same for every vehicle's 3
     nearest drivers at once.
     **Reliability ranking (28 Sep 2026, like Namma Yatri's intelligent pool; `trips/driver-rank.ts`,
     `trips/driver-offer-stats.service.ts`):** the queue order uses ranking minutes
     `eta × (1 + min(rankMaxPenalty, rankWeightAccept·(1 − acceptRatio) + rankWeightCancel·cancelRatio)) − eta × idleShare`.
     The penalty cap `rankMaxPenalty` (0.5) keeps a bad record to at most ETA × 1.5, so a rider never waits for a much
     farther driver (without it the defaults allowed ETA × 2.5).
     acceptRatio = accepted ÷ answered offers (accepted + declined + ignored), cancelRatio = driver-fault cancels ÷
     accepted, both over the last 7 days and only once the driver had `rankMinOffers` (10) offers (new drivers are
     neutral). idleShare = `rankIdleMaxBoost` (0.15) × min(1, idle minutes ÷ `rankIdleFullMin` (30)), idle since the
     later of the last trip end (`driver:busy` released) and going online (offline → online): a share of the driver's
     own ETA, so a long wait never beats a driver more than 15 % nearer. Defaults `rankWeightAccept` 0.5,
     `rankWeightCancel` 1.0; `rankEnabled` off = plain ETA. Counters: Redis hash `drv:stats:<id>:<yyyymmdd>` (UTC
     day; fields `o` offered at send, `a` accepted when the guarded write wins, `d` declined, `i` offer expired,
     `c` cancel after accept judged DRIVER), 8-day TTL, read for all candidates in one pipeline (7 HGETALL + 2 GET
     each). The Butterfly head start and `assignBatch` work on the ranking minutes. The trip is re-read (still
     SEARCHING) in `fill` right before offering, after the slow ETA/ranking step, so no extra check was needed.
     **Butterfly (27 Sep 2026), called Pink Taxi in every app since 5 Oct 2026** (riders, drivers, admin, website
     and API messages; code keeps `Butterfly*` / `womenDriver`): `Trip.womenDriver` (`NONE` / `PREFERRED` / `ONLY`, booking field `womenDriver`,
     women riders only: the passenger's `gender` must be `FEMALE`, rides only). `ONLY` keeps women drivers
     (driver `user.gender = FEMALE`) and never falls back; `PREFERRED` ranks men as if 8 min further
     (`PREFERRED_HEAD_START_MIN`, `drivers/women-drivers.ts`), so men still get it when no woman is near.
     Apps: P-10 Pink Taxi strip (`PinkTaxiStrip`, `ButterflyMark` in tamiltaxi_ui, pink `TtColors.butterfly*`):
     a switch, then Women first / Women only, and pink vehicles in the list; before 5 Oct a larger Butterfly card
     with Any driver / Preferred / Women only. Shown only when the rider is a woman; Safety preferences "Prefer women
     driver" is its default. "Women only" re-quotes with `womenOnly`. The driver request card (30 Sep 2026) has a
     pink band on every Butterfly trip, PREFERRED and ONLY (`RideRequest.womenDriver`, `isButterfly`;
     `isWomenOnly` = ONLY): a pink border, a filled "Pink Taxi" badge with the `ButterflyMark` and "Women drivers
     only" / "Women drivers first", and the butterfly on a pink circle in the rail (the first `RequestPerk`). The
     overlay carries `womenDriver` too.
     **"Who's riding?" (28 Sep 2026):** booking field `rider: { name, phone, isWoman }` (rides only) stores
     `Trip.riderName / riderPhone / riderIsWoman`; Butterfly needs a woman *rider* (the account holder with gender
     FEMALE, or `rider.isWoman`). The driver's offer shows the rider's name and phone (`passenger.bookedBy` = the
     account holder). Abuse guard: a driver can cancel with the code `BUTTERFLY_MISMATCH` ("Rider is not a woman",
     no penalty: Tamil Taxi has no driver cancel penalties); after 2 such cancels on trips booked for someone else the
     account gets 403 for Butterfly-for-others (own Butterfly rides and normal rides still work). No SMS to the
     rider yet: the account holder shares the ride OTP. Apps: P-10 "For me ▾" chip (next to "Choose a ride") → P-10b sheet (name, mobile,
     "She's a woman"); it resets to Me after a finished ride. Driver: request card shows the rider with "Booked by …",
     and D-16 / D-17 offer the cancel reason on any Butterfly ride (both choices are women riders only). Admin trip page shows the rider and Butterfly.
  5. The whole batch is assigned together (`assignBatch`: all trip–driver pairs by ranking minutes, each driver first in
     only one rider's queue). **Several drivers at once (10 Oct 2026, like Rapido and Namma Yatri):** the first
     `offerFanOut` (3) drivers in the trip's queue get the request together, each with `offerSeconds` to answer; the
     first accept wins (the guarded `updateMany`) and the others get `trip.offer_closed` (their accept → 409 "This
     request is no longer available"). Losing that race is not counted against a driver (only declines and timeouts
     are). A decline or timeout gives that driver's place to the next in the queue (`DispatchService.fill`), so up to
     `offerFanOut` drivers look at it until the queue runs out. `offerFanOut` 1 = one driver at a time (Uber style, the
     behaviour before 10 Oct). A vehicle the rider adds ("Book any") fills free places at once without cutting open
     offers; added extra re-sends the request at the new fare to everyone who has it.
     **One offer, one trip (28 Sep 2026):** a driver who is busy or still deciding on another request is skipped
     (next candidate; they come back in a later search). Accept claims `driver:busy` atomically before the database
     write (409 "Finish your current trip first" if it holds another trip) and releases it if the write loses.
  6. **Out of candidates (26 Sep 2026):** search again every 4 s. A driver who let the offer **time out** can be
     offered it again (e.g. the only driver around); one who **declined** is excluded for that trip
     (`dispatch:<id>:declined`). `NO_DRIVERS` after 90 s if any driver was offered it, else after 30 s, but never
     before the radius has widened fully plus 15 s (60 s with the defaults), counted from the booking or the last
     added vehicle (`dispatch:<id>:since`); or at once when a fresh search at the maximum radius finds only drivers
     who declined. Offer timeouts and re-searches are durable jobs (`offer.expire`, `dispatch.research`, since 28 Sep
     2026), so they survive an API restart. A sweep every 15 s still re-queues or ends SEARCHING trips with no open
     offer, pending batch or scheduled re-search (safety net). Each offer stays open 5 s past its timer so the
     timeout handler still sees whose offer it was; its `offer.expire` job id is `<tripId>:<driverId>` (one per
     driver offered).
- **Dispatch log and offers by hand (11 Dec 2026, like Namma Yatri's ops dashboard):** `DispatchLogService`
  (`trips/dispatch-log.service.ts`) keeps what dispatch did in Postgres after the Redis state is gone (migration
  `20261211120000_dispatch_log`). `TripSearch`: one row per search round (radius, `inRange` drivers found,
  `eligible` after the declined / paused / own-account / booking-preference filters); a round that finds the same as
  the one before folds into it (`repeats`, `lastAt`; `dispatch:<id>:searchlog`). `TripOffer`: one row per offer
  (driver, the card's pickup km and ETA, `offeredAt`, `byId` = the admin who sent it by hand) with its `outcome`:
  ACCEPTED, DECLINED, TIMED_OUT, RELEASED (the driver accepted another request), CLOSED (the search ended: another
  driver took it, the rider cancelled, no driver), or SKIPPED_BUSY / SKIPPED_FULL for a driver next in line who got
  nothing (once per trip, driver and reason; `dispatch:<id>:skiplog:<driver>:<outcome>`). Writes are best effort: a
  failed one is logged and dispatch carries on. `GET /v1/admin/trips/:id/dispatch` (trips.view) returns
  `{searches, offers, summary}` (the wait until the accept, rounds, offers sent, a count per outcome).
  `GET /v1/admin/trips/:id/nearby-drivers` (drivers.view: it names drivers with their phones and where they were last
  seen), while the trip is SEARCHING or SCHEDULED (else `[]`): up to
  20 drivers of its vehicles within `maxSearchRadiusKm` of the pickup, nearest first: free ones as dispatch finds
  them, plus approved ones on a trip or offline whose last fix (`driver:lastfix`) is inside the radius and under a day
  old; each with `state` (FREE, ON_TRIP, OFFERED, DECLINED, EXCLUDED, OFFLINE), `canOffer` and the `reason` when not.
  `POST /v1/admin/trips/:id/offer {driverId}` (trips.manage, audit logged; `DispatchService.offerByHand`) sends a
  SEARCHING trip to that driver the normal way (card, push, `offerSeconds`, accepted like any other) and takes them
  out of the trip's queue. 400 when the driver can't take it at all (not approved, blocked, paused, the rider's own
  account, a man for a women-drivers-only ride, the wrong vehicle), 409 when not now (the trip isn't searching; the driver dropped this trip, already has
  it, is on a trip, is offline or has `maxOpenOffers` open). A driver who declined may be asked again (staff phoned
  them); booking preferences and the parcels switch are not checked. Their decline or timeout carries on the normal
  search; if the search ended while the offer was being sent, the request is taken back (409). The list and the
  offer share one rule set (`trips/hand-offer.ts`). The log's outcomes hold under races: an accept wins over a
  timeout or close written a moment before it, and an offer row left open on a trip that no longer searches reads as
  CLOSED.
- **Trip breadcrumbs and actual distance (28 Sep 2026, like Namma Yatri's location-updates):** every accepted GPS
  fix of a driver with an active trip (live or from a buffered batch) is appended to `trip:pts:<tripId>` with the
  current phase (`realtime/trip-track.service.ts`); fixes with `acc` > 50 m are not recorded, mock ones are counted.
  At completion (before the guarded status move, so it is stored with it; one Redis read) `summarizePath`
  (`trips/trip-path.ts`) sorts the points, drops exact duplicates and jumps faster than 120 km/h from the last kept
  point (after 3 jumps in a row it re-anchors), then sums haversine steps of the ride part. Stored on Trip:
  `actualDistanceM` (null when `distanceCalcFailed`), `approachDistanceM` (drive to the pickup), `pathPolyline` (ride
  path, Douglas–Peucker 10 m, Google-encoded), `gpsPoints` (ride points kept), `gpsMockCount`,
  `distanceCalcFailed` (fewer than 2 ride points, or kept points more than 2 km apart). The Redis keys are deleted
  when the trip completes, is cancelled or goes back to searching. Fares stay the quote. Migration
  `20260928170000_trip_breadcrumbs`. Learned hex-to-hex speeds (`HexStatsService.rebuild`) use `actualDistanceM`
  when it was measured, else the quoted `distanceKm`.
- **Fare sanity flags (28 Sep 2026, `trips/fare-review.ts`):** no fare is ever recomputed; at completion the trip gets
  `needsReview = true` and a line in `reviewNote` (appended to a stuck-trip note) when (a) any mock-location fix was
  seen (`gpsMockCount > 0`), (b) `actualDistanceM` differs from the quoted `distanceKm` by more than
  max(1.2 km, 25 %) (`DISTANCE_DIFF_MIN_M`, `DISTANCE_DIFF_SHARE`, like Namma Yatri's
  `actualRideDistanceDiffThreshold`) **and** the driver marked Arrived outside `arrivalRadiusM` or ended outside
  `dropRadiusM` (the `arrivedFarReason` / `endFarReason` flow), or (c) `distanceCalcFailed`. Thresholds are code
  constants (not admin settings). `PATCH /v1/admin/trips/:id/review {needsReview, note?}` clears (or sets) the flag;
  the note is appended as "Reviewed: …" and the call is in the audit log. `GET /admin/trips` leaves out
  `pathPolyline`.
- **Pickup ETA on quotes (27 Sep 2026):** `POST /v1/fares/quote` adds `pickupEtaMin` to each quote: road ETA of the
  fastest of the 3 nearest free drivers of that vehicle within `maxSearchRadiusKm`, or `null` when nobody is near.
  Body `womenOnly: true` counts women drivers only (Butterfly "only"). P-10 shows "3 min away · Drop 9:24 PM" and a
  Fastest chip from it. Stored trip fares don't carry it.
- **Realtime (`/rt`):** connect with `auth: { token }`; rooms `user:<id>`, `driver:<id>`, `trip:<id>`. Events:
  `trip.offer`, `trip.updated`, `trip.location {tripId, lat, lng, at, hdg}`, `trip.message`, `trip.no_drivers`,
  `safety.check {tripId, kind, eventId, title, message}` (passenger's user room, 6d).
  Drivers stream `driver:location`; clients `trip:join {tripId}` (participants only).
- **Driver GPS uploads (28 Sep 2026):** every fix is `{lat, lng, ts, acc, spd, hdg, mock}`: `ts` = when the phone
  took it (epoch ms), `acc` accuracy m, `spd` m/s, `hdg` degrees, `mock` = Android's `Position.isMocked`. All but
  lat / lng are optional, so old apps sending `{lat, lng}` still work (their `ts` = server time). Four ways in, one
  path (`realtime/location-ingest.service.ts`): socket `driver:location <fix>`, socket `driver:locations {fixes}`
  (acked `{ok, accepted, isLive}`), `POST /v1/drivers/me/location <fix>` (heartbeat, 204) and
  `POST /v1/drivers/me/locations {fixes: [...]}` (≤ 500, 200 `{accepted, isLive}`). DTO `LocationDto` checks types;
  `sanitizeFix` (`drivers/location-fix.ts`) drops bad or (0, 0) coordinates and fixes older than 12 h, clamps `ts` to
  the server clock and ignores out-of-range extras. A batch is sorted by `ts`; only its newest fix may move the
  driver in the index, and only when it is newer than the stored `driver:alive` time (so a late flush never
  overwrites a live position). Live fixes are stamped with the server time; batch fixes with their own `ts`.
  Offline or blocked drivers' uploads are ignored (checked from the `driver:state` cache, not Postgres). The driver app keeps fixes (same 5 s / 20 m rule) in a `FixBuffer`
  (tamiltaxi_data, 500, oldest dropped) while the socket is down, uploads them over HTTP every 30 s instead of the plain
  heartbeat (plain heartbeat when the buffer is empty), and over the socket on reconnect; a failed upload puts them
  back. The buffer is cleared on going offline without a job.
- **Quiet drivers (7 Dec 2026):** `Driver.isOnline` is the driver's switch; it used to stay true for days when the
  app stopped while online (killed, phone off, no signal), so Drivers › Online now and the dashboard counted drivers
  the Live map (only `driver:alive`, 90 s) and dispatch no longer saw. The job `drivers.quiet-sweep` (every 2 min,
  `admin/quiet-driver-sweep.service.ts`, `drivers/quiet-drivers.ts`) takes offline the online drivers whose
  `driver:lastfix` is 10 minutes old or missing and who have no active trip (`DriverStatusSync`: index, state cache,
  online session, socket `driver.status`), then sets `driver:quiet:<id>`. A connected app sends a fix every 20 to
  30 s, also standing still. If that app was only out of reach (it may not have heard `driver.status`), its next
  upload finds the mark and goes through `goOnline` again (same checks), so it is back online without a tap.
  Going offline any other way deletes the mark, so a late fix never undoes a tap on Offline.
- **Fares:** same engine as the apps. Distance: measured demo routes, then Google Routes distance (the shortest of the
  default and alternative routes, cached), then
  haversine × 1.3; duration uses 18 km/h so prices stay predictable. **Travel time for display:** fare routes are
  `TRAFFIC_AWARE` (no extra cost: the stopovers already bill Pro), and quotes carry `travelMin` (Google's minutes,
  `maps:tt:*` 15 min; null without Google or for the demo routes). `POST /fares/quote`, the trip's stored `fare` and
  `POST /maps/route` (cache only, never a refresh) return it; the apps show `travelMin ?? durationMin` on the route
  chip ("11.4 km · 24 min"), the P-10 "Drop 9:24 PM" and the in-trip ETAs, while the fare breakdown keeps
  "Time charge · 38 min at 18 km/h". Old app builds ignore the field.
- **Payments:** the app is free, so nothing is charged (6a). Riders pay drivers in cash or in their own UPI app.
- **Login codes on WhatsApp, SMS as the backup (9 Dec 2026):** `OtpService.deliver` sends the 6-digit code on
  WhatsApp through WATX (`WatxClient` in `modules/auth`, `POST https://app.watx.in/api/v1/messages` with
  `Authorization: Bearer <WATX_API_KEY>`, body `{to: "+91…", type: "template", template: {name, language: "en_US",
  params: [code]}}`). `POST /auth/otp`'s optional `app` (`passenger` | `driver` | `admin`) picks the template: driver →
  `login_otp_driver`, anything else → `login_otp_passenger` (older app builds send no `app`). Both are Meta
  *authentication* templates, zero-tap (keep their expiry line at 5 minutes, as codes live 300 s). When WATX refuses
  the message or can't be reached (bad key, template paused, WATX balance, network, 10 s timeout), the same code goes
  by SMS through StartMessaging (`SmsClient`, `POST https://api.startmessaging.com/otp/send` with
  `X-API-Key: <STARTMESSAGING_API_KEY>`, body `{phoneNumber: "+91…", variables: {otp: code}}`, ₹0.25 a message, its
  own approved text "Your verification code is 123456. Valid for 5 minutes.", no DLT registration of our own). WATX
  takes a message for a number without WhatsApp too (it just never arrives), so that case doesn't fall back to SMS.
  Without `WATX_API_KEY` the codes go by SMS only; without either key nothing is sent. Live mode
  (`OTP_DEV_MODE=false`): a failed send is 503 ("Couldn't send the code on WhatsApp", or "… by SMS" when the backup
  failed too), and production refuses to start without one of the keys. Dev mode (staging): the code is also logged,
  a failed send is ignored, and both the code sent and `DEV_OTP_CODE` sign in, so the seeded test numbers keep
  working; signing in with one still sends it a message. Review numbers (`OTP_REVIEW_PHONES`, 16 Oct 2026) never get
  one, so a store reviewer's made-up number texts nobody; they sign in with `OTP_REVIEW_CODE`, in live mode too, after
  the same send step and guards. History: WhatsApp from 15 Oct 2026, SMS only from 3 Dec (StartMessaging), WhatsApp
  first again from 9 Dec. Installed apps up to rider 0.1.3 / driver 0.1.4 say "OTP on WhatsApp" and fill it in from
  WhatsApp (their templates' hashes: "WhatsApp autofill" below); main's next releases still say SMS (ROADMAP).
- **WhatsApp autofill (15 Oct to 3 Dec 2026, still in the installed apps):** `packages/tamiltaxi_whatsapp_otp` (in
  git before `d9f9446`), a small Android plugin (Java). P-03 / D-03 and Resend call `WhatsAppOtp.expectCode()` just
  before `POST /auth/otp`: Meta's handshake, a `com.whatsapp.otp.OTP_REQUESTED` broadcast to WhatsApp and WhatsApp
  Business carrying a `PendingIntent` (`_ci_`) that names the app. WhatsApp then hands the code over by broadcast
  (zero-tap) or from its Autofill button (one-tap); P-04 / D-03b fill the boxes and verify. Without the handshake, or
  without WhatsApp, the message shows Copy code and the user types it. The templates name the package and its
  signature hash: debug-keystore APKs passenger `OQje1c76xHw`, driver `7nA4P/uF07l`; Google Play installs (Play app
  signing, 16 Oct 2026) passenger `h2WEARKO5f3` (quantum-ready copies `tedTg5qm/3F`, `4xRQYepqQ14`), driver
  `6YXSOQUbnwa` (quantum-ready `zBkmRuObWGN`, `Ak690VpcT7f`). Hash = first 11 chars of
  base64(SHA-256("<package> <certificate DER as hex>")).
- **SMS autofill (3 Dec 2026):** `packages/tamiltaxi_sms_otp`, a small Android plugin (Java) used by both apps,
  on Google's SMS User Consent API (`play-services-auth-api-phone`; no SMS permission, so nothing to declare on Play).
  P-03 / D-03 and Resend call `SmsOtp.expectCode()` just before `POST /auth/otp`: `startSmsUserConsent(null)` (any
  sender: StartMessaging's sender IDs change), so Play services waits 5 minutes for the next SMS with a code. When it
  comes, the app shows Play services' sheet "Allow Tamil Taxi to read this message?" (only after checking the
  sheet's intent resolves to `com.google.android.gms` and grants no URI permissions, Google's advice against intent
  redirection); on Allow the plugin takes the first 6-digit number in the message and P-04 / D-03b, listening on
  `SmsOtp.codes`, fill the boxes and verify. On Deny, from a sender in the phone's contacts (the API never offers
  those), or without Play services, the user types the code. No app hash in the message is needed, unlike the SMS
  Retriever API, which our provider's fixed text can't carry. Until 3 Dec 2026 the plugin was
  `packages/tamiltaxi_whatsapp_otp`: Meta's zero-tap / one-tap WhatsApp handshake, with the apps' signing hashes in the
  WATX templates.

---

## 6a. Free app

Tamil Taxi is free for drivers and riders: **0% commission and no subscription** (owner decision, 26 Sep 2026). The owner
pays the running costs. The Contribute page (Account › Contribute in both apps, UPI button + QR, monthly running cost)
was removed on 6 Oct 2026, with its admin settings and the `contribute` block of `GET /app-config`.

- **No driver plans (removed 13 Nov 2026).** Paid plans were switched off on 26 Sep 2026 (`driverPlansEnabled`) and
  then taken out of the code: no `subscriptions` module (`/plans`, `/subscriptions/*`), no `Plan`, `Subscription` or
  `Payment` tables (migration `20261113180000_remove_driver_plans` drops them with every trial row, and the
  `driverPlansEnabled` / `trialDays` / `graceDays` settings), no admin Driver plans pages, and no plan screens in the
  driver app (D-11, D-12, D-24, D-25, S-14 and the Plan tab). Going online checks approval, a pause and the photo only.
  Registration creates the driver with no trial. D-05 shows what each vehicle carries ("3 passengers", "Up to 1.5
  tonnes", model hint, "+ Parcels" on bikes and scooties). Driver apps up to 0.1.3 still call `/subscriptions/me` on
  Home: the 404 is ignored (they hide plans when `driverPlansEnabled` is missing).
- **Where the apps say it** (owner, 3 Oct 2026: not on every screen). The trip-end payment screens, to remind riders
  and drivers why to come back: P-19 ride completed and PP-10 parcel delivered ("Karthik keeps the full ₹66. Tamil
  Taxi takes 0%."), D-19 Collect payment ("You keep 100% of this fare"). Plus the places that explain the app:
  onboarding (P-02b, D-02), About, the legal text, and the driver's Earnings total
  ("Commission saved"). Not on Home, parcel home, fare breakdowns (no "Tamil Taxi commission ₹0" line), trip
  details, the driver splash or the empty / UPI screens.
- **Public config:** `GET /v1/app-config` (no auth) →
  `{ supportPhone, scheduledDispatchLeadMin }`. Apps: `appConfigProvider` in `tamiltaxi_data` (`src/api/app_config.dart`;
  mock mode uses `AppConfig.demo`, an unreachable API falls back to `AppConfig.fallback`).

---

## 6c. Identity verification (by hand)

**Didit removed (4 Nov 2026):** identities are only checked by hand. Gone: the Didit sessions, SDK (`didit_sdk`, out
of both apps), webhook (`/v1/kyc/didit/webhook`, `/v1/kyc/session`, `/v1/kyc/sync` answer 404), face match, the
`manualIdentityCheck` setting, the **daily selfie** before going online (`dailySelfieCheckEnabled`,
`POST /v1/drivers/me/selfie-check`, S-13 / D-09) and the riders' **Verified** badge (riders have no identity check;
offers no longer carry `passenger.isVerified`, trips no longer include the rider's identity status). Migration
`20261104120000_remove_didit` dropped `IdentityVerification` and `IdentityPurpose`, `Driver.selfieFile`,
`photoMatchScore` and `selfieCheckedAt`, reset riders' identity status and deleted the two settings rows. The
reference selfies Didit returned stay in S3 under `kyc/` (the role may delete objects since the 12 Dec 2026 move, see
9b; they haven't been removed).

- **The check (since 3 Nov 2026):** drivers upload their **driving licence and Aadhaar** (`KycDocType`
  `DRIVING_LICENCE`, `AADHAAR`), which an admin verifies, and the **profile photo**, which the admin approves as the
  face matching them (`SELFIE` was added and dropped the same day: the enum value stays, unused; migration
  `20261103120000_manual_identity`). They mirror on `User.identityStatus` (both verified and the photo approved →
  APPROVED, either rejected → DECLINED, anything waiting → IN_REVIEW; `DriverApprovalService.syncManualIdentity`).
  Only drivers whose app sends **`x-app-version`** (from 0.1.2, kept as `Driver.appVersion` by `GET /v1/kyc/me`) are
  asked (`isIdentityRequiredFor`); older apps can't upload them and are approved on RC + insurance.
  `GET /v1/kyc/me` returns `{isEnabled: false, isRequired, status, verifiedAt}` (plus empty `fullName`,
  `documentType`, `documentLast4`, `documents`, `reasons`, which apps up to 0.1.1 read). `GET /v1/drivers/me/documents`
  lists the four uploads (rows made on first read); the admin lists show the licence and Aadhaar once uploaded.
- **Admin review (3 Nov 2026):** one **Review** dialog per driver (`DocumentReviewer`; Approvals › Documents to review
  and the driver page's KYC card): each upload large (PDFs inline), the driver's photo and account name beside the
  licence and Aadhaar, Verify (valid-until date for RC, insurance and licence; none for Aadhaar), Reject with one-tap
  reasons, then on to the next waiting item; the new profile photo is reviewed there too.
- **Driver pushes:** only a rejection (document or photo) or "You're approved! 🎉" once everything passes; no push per
  verified document, per upload or per identity step. A photo approval is told only when it lets an
  already-approved driver go online (their first photo).
- **Driver profile photo (riders see it, like Rapido):** the driver takes it on D-07 › Profile photo (front camera,
  light tips) and sees a **"How riders will see you" preview card** with Retake / Use this photo; nothing is
  uploaded before they confirm. **Every photo waits for an admin**: `POST /v1/drivers/me/photo` stores it as
  `pendingPhotoFile` (`{status: IN_REVIEW}`) for Drivers › Approvals › Photos or the driver page › Profile photo ›
  Approve / Reject with a reason (pushes to the driver); the current photo stays until a new one is approved.
  `GET /v1/drivers/:id/photo` (and `/drivers/me/photo`) serves it only to the driver, admins and riders who had a
  trip with them (else 404); the apps load it with the session token (`driverPhotoProvider`, `DriverAvatar`), with
  `?v=<file>` as cache key. Passengers see it on every driver card (P-13/15/16, chat, rate, trip details, parcel
  screens, driver-cancelled). **Going online needs a photo** wherever the identity step is asked (`403 PHOTO_REQUIRED`).
  **And a service area within reach** (7 Dec 2026): the point sent to `POST /drivers/me/online` must be in an active
  city's service area or within the widest search radius (`max(searchRadiusKm, maxSearchRadiusKm)`, 15 km) of one of
  its cells (`GeoService.isNearService`), since dispatch never reaches a driver further out; else `403
  OUTSIDE_SERVICE_AREA` "Tamil Taxi isn't running here yet. You can go online within 15 km of a city we serve" (the
  driver app shows the message). Not checked again while online: a driver who drives away stays online.
- **Driver approval (`kyc/driver-approval.ts`):** APPROVED when VEHICLE_RC + INSURANCE are verified by an admin **and**
  (apps from 0.1.2) the identity is APPROVED. A rejected document or declined identity → REJECTED; a re-upload →
  PENDING. ON_HOLD is never changed automatically; drivers approved before stay approved (also those Didit
  approved). New drivers only get RC + insurance rows (and the licence and Aadhaar on first read from a 0.1.2 app);
  the old document types stay in the enum and are hidden from the apps and the admin queue.
- **Document expiry (1 Nov 2026, `kyc/document-expiry.ts`, `document-expiry.service.ts`):** `KycDocument.expiresOn`
  (DATE, valid until that day) and `expiryNotifiedDays` (migration `20261101120000_document_expiry`). The admin enters
  the date printed on the RC or policy when verifying: `POST /v1/admin/drivers/:id/documents/:type {status: VERIFIED,
  expiresOn?: "2027-03-31"}` (a past day → 400; verifying a verified document again just changes the date, and a new
  date restarts the reminders). The hourly job `kyc.expiry-scan` (Redis jobs, scheduled once at start-up): 30 and 7
  days before, a push to the driver on the `account` channel (`kind: document_expiry`, "Your insurance expires in 7
  days", 9 am to 8 pm IST only, each once); the day after the date (IST), the document is **rejected** with "Expired on
  12 Dec 2026. Please upload the renewed insurance", which makes the driver REJECTED and offline like any rejected
  document (push "Insurance needs attention", the app's Re-upload). A new upload clears the date (the new one gets
  its own when verified). `GET /v1/admin/kyc?status=EXPIRING` = verified documents valid for 30 days or fewer,
  soonest first. The driver app has no way to upload a renewed document before the old one expires (ROADMAP).
- **Looking after one person (1 Oct 2026, `admin/admin-people.service.ts`):** `AdminNote` (internal notes keyed by
  user, so a driver's driver and account pages share them; author kept, set null if their account goes; migration
  `20261001110000_admin_notes`): `GET|POST /v1/admin/users/:id/notes {body 2–1000}`, `DELETE /v1/admin/notes/:id`.
  `GET /v1/admin/users/:id/activity?limit=&side=` = the person's audit rows (account, driver profile; `side=rider`
  leaves the driver profile's rows out, for the rider page; a bulk approval writes
  one row per driver it approved, so skipped drivers get none) as readable lines (`admin/activity.ts`, e.g. "Put on hold: Insurance expired", "Vehicle RC verified")
  with the admin who did it. `POST /v1/admin/users/:id/message {title 3–65, body 3–240, app?: DRIVER|PASSENGER|BOTH}`
  pushes on the `account` channel (`type: admin_message`) and returns `{devices}` (0 = no phone registered, nothing
  sent). `PATCH /v1/admin/drivers/:id/profile` fixes vehicle kind (offline only, else 409), work type, model, colour,
  plate (unique, 409) and UPI ID; `POST /v1/admin/drivers/:id/offline` takes an online driver offline (409 when
  offline). `PATCH /v1/admin/users/:id` also takes `email` (null clears). The photo review route is audit logged too.
- **Manual approval (1 Oct 2026):** setting `driverAutoApprove` (default on). Off: a driver who passes every check
  stays PENDING ("Ready to approve") until an admin approves them; rejections still reject at once.
  `approvalChecklist()` in the same file gives each step's state (DONE / REVIEW / TODO / FAILED) for RC, insurance and
  (apps from 0.1.2) IDENTITY. `GET /v1/admin/approvals?stage=ready|documents|identity|driver|photos&q=&page=` lists one
  bucket (pending drivers sit in exactly one of the first four; `identity` = the licence and Aadhaar verified, the
  profile photo still to approve or take, shown as "Waiting for the photo"; photos = any driver with
  `pendingPhotoFile`) with `counts` per stage, `autoApprove` and `identityRequired`. `POST /v1/admin/drivers/approve
  {ids}` (≤ 50) approves the pending, ready ones and returns `{approved, skipped: [{id, reason}]}`.
  `PATCH /v1/admin/drivers/:id` takes an optional `reason` (3–200 chars, kept in the audit log) and pushes the
  decision to the driver (`NotifierService.driverStatus`). `GET /v1/admin/drivers/:id` adds `checklist` and
  `identityRequired`.
- **Work type (D-04):** bikes and scooties are listed once, under Rides, tagged "+ Parcels" (they get goods-bike parcels
  too, "Parcels too"); Deliveries lists the goods vehicles (3-wheeler, mini truck, pickup, truck). D-05 follows.
- **Driver app, the app before approval (10 Nov 2026):** after the OTP a new driver sees **D-07 Registration**
  until their vehicle and details are saved (step 1 below); from then on **every** signed-in driver opens on Home
  (`driverStartRoute`: the splash and the OTP; it still reads `GET /drivers/me` to keep the last status for an offline
  start, and a 401 goes to Welcome). Until an admin approves them (`driverApprovalProvider`: pending or rejected) Home
  shows a **verify banner** that can't be closed (`VerifyBanner`: "Verify your documents to go online · 3 left · use
  the Meter meanwhile" → **Verify now**; "Documents under review" → View; "1 document needs a new upload" → Fix now;
  all open D-07, which then has a back arrow) and **Go online is locked** with the reason above it; the Meter,
  Earnings, Rate card, Account, Help and Services all work (the API only refuses going online). The count is D-07's
  own (`RegistrationProgress.of`, one rule for both). A `driver.status` push refreshes the banner; an approval while
  waiting says "You're approved! Go online to get requests." (not "taken offline"); back under review (a new plate)
  leaves the driver on Home with the banner; on hold still opens S-10 from Go online. Account has one **Vehicle &
  documents** item (was Documents and Vehicle details): before approval it opens D-07, after it the read-only page
  with the vehicle on top (Edit → vehicle details) and the documents. Mock mode is approved; the Design gallery's
  D-14f shows the banner. D-07 has a vehicle card (plate or "Your vehicle", name and phone, vehicle art, a pill: "n to do" / "Under
  review" / "1 error", and a navy band with the next thing to do) and the checklist:
  1. **Vehicle and personal details** → D-04 work type → D-05 vehicle → D-06 details ("Step n of 3"); D-06 creates
     the driver (`SignupController.commit`, `SignupDraft.detailsSaved`) and goes to Home (its banner leads back here). Live, the vehicle
     type is fixed after that, so Edit opens D-06 only. The steps below show locked until this is done (a new
     driver has no account to upload to, and nothing is loaded from the API before it).
  2. The **driving licence** and **Aadhaar** uploads (one row each), then the profile photo (live).
  3. RC and insurance uploads, each on its own card outlined by status (green verified, amber under review, red
     rejected, with the admin's reason and Re-upload).

  Once everything is in, D-07 shows "All done, under review" with **Check status** and checks quietly every 30 s
  while it is open (mock: after `SimTimings.applicationReview`); approval → Home. A **Help** button in
  the header opens `/help` (no approval needed), and **Log out** sits at the end. Shared code in `tamiltaxi_data`
  (`identity/identity.dart`: `IdentityCheck {status, isRequired, verifiedAt}`, `IdentityRepository` API + mock,
  `identityProvider`); in mock mode the identity is asked and the licence and Aadhaar rows are added on first upload.
- **Admin panel:** the driver page's **Identity check** card shows the status and whether the check is asked of the
  driver (apps from 0.1.2); KYC progress counts RC + insurance + identity; the KYC queue shows each driver's identity
  status.

---

## 6d. Rider safety (apps/api/src/modules/safety)

Everything here is free: FCM pushes, sockets and the phone's own share / SMS / call apps. No paid SMS or IVR.

**Live trip share link (28 Sep 2026).** `POST /v1/trips/:id/share` (the trip's passenger) returns
`{url, token, expiresAt}`. The token is `<tripId>.<exp base36>.<sig>`: HMAC-SHA256 with a key derived from
`JWT_SECRET` (`share-token.ts`, no table). It works until 30 min after the trip ends (completed, delivered,
cancelled); a link made while the trip runs carries a 12 h cap, and the read also checks the trip's end, so it stops
30 min after the end either way. `GET /v1/share/:token` is public (no JWT) and rate limited in Redis
(`rl:share:ip:<ip>` 60/min, `rl:share:tok:<tripId>` 240/min; the IP is the first `X-Forwarded-For` entry). It returns
only: status, kind, driver first name, vehicle kind / model / colour, plate, the driver's last GPS fix (only while the
trip runs), pickup and drop (name + point), a straight-line ETA (free, no Google call) to the pickup or the drop, and
`expiresAt`. No phone numbers, no OTP. Bad token → 404, expired → 410.

The link opens the public page `/track/<token>` in the admin app (6b), outside the signed-in panel.

**SOS (28 Sep 2026, like Namma Yatri's Safety `Sos`).** `POST /v1/trips/:id/sos {lat?, lng?, note?}`, allowed for
the trip's passenger or driver while it runs and up to 6 h after it ended. It writes an `Sos` row (tripId, userId,
role PASSENGER|DRIVER, lat/lng = the phone's fix, else the driver's last GPS fix while the trip runs; status
OPEN → ACKNOWLEDGED → RESOLVED | FALSE_ALARM; source BUTTON | CHECK | ARRIVAL; note; acknowledged / resolved at + by)
and a `SafetyEvent` SOS_LINKED on the trip, pushes every ADMIN user's phones (urgent, channel `safety`; setting
`sosAdminAlert`, default on; the admin web panel has no realtime channel, so its SOS page polls every 10 s) and
answers `{sos, shareUrl, shareExpiresAt}` (the live link above, for the SMS to contacts). A repeat by the same person
within 2 min returns the same SOS (double taps).

Admin API: `GET /v1/admin/sos?status=OPEN|ACKNOWLEDGED|RESOLVED|FALSE_ALARM|active&page&pageSize` (open first, then
newest; `open` = open count), `POST /v1/admin/sos/:id/ack` (only while OPEN, else 409), `POST /v1/admin/sos/:id/resolve
{status: RESOLVED|FALSE_ALARM, note?}` (409 once closed). Since 11 Dec 2026 each item of the list carries `shareUrl` /
`shareExpiresAt` (the trip's live link above, while the SOS is open or acknowledged and the link still works, else
null) and `handoffs` (oldest first, each with `by {id, name}`), and `POST /v1/admin/sos/:id/handoffs {to:
EMERGENCY_112|POLICE_STATION|FAMILY|OTHER, note? (≤ 300)}` (201) records who an admin handed the SOS to (table
`SosHandoff`, migration `20261211120100_sos_handoffs`); an open SOS is acknowledged with it, a closed one gets 409. All
three are written to `AuditLog` (entity `sos`). The admin trip (`GET /v1/admin/trips/:id`) includes `sos` and
`safetyEvents`.

Admin panel: **SOS** page (`/safety`, Operations; red badge = open count): open rows highlighted, who (and the other
side's phone), trip, a map link, Acknowledge / Handed to… / Resolve (note required) / False alarm, auto-refresh every
10 s. While the live link works, the trip cell has **Copy live link** and **Send on WhatsApp** (opens WhatsApp with
the link and the plate; staff pick the contact), else "No live link: the trip ended over 30 min ago". **Handed to…**
asks who (112, Local police station, Family contact, Other) and an optional note; each record shows under the status
("Handed to 112 · 10:45 pm · Ravi"). Staff with `support.view` only see the queue and can send the link; the buttons
that change an SOS need `support.manage`. The trip page has a Safety card (SOS + events) and a red banner while an
SOS is open.

Apps: passenger P-17 raises the SOS on opening (during a trip) and shows whether the safety team was alerted; if the
call fails it says so (Try again) and the phone's own options stay: Call 112 and "Text my location" (the SMS carries
the live link, else a maps link). Driver D-18b (the SOS button on the in-trip screen) calls the same endpoint with the
GPS position; if it fails, or there is no job, it falls back to a "Safety concern" support ticket.

**Stop detection during a ride (28 Sep 2026, like Namma Yatri's StopDetection).** Runs on every driver GPS fix of a
trip that is IN_PROGRESS / PICKED_UP, without a database read: at start `SafetyMonitorService.rideStarted` writes
the Redis hash `trip:safety:<id>` (passenger, kind, pickup, drop; 12 h TTL, deleted with the trip's jobs) and
`LocationIngestService` passes each upload (socket, heartbeat, buffered batch) to `onFixes`. `stepStop`
(`stop-detector.ts`) keeps an anchor (`aLat`, `aLng`, `aT` in the hash): a fix more than `stopRadiusM` (30) away moves
it; staying within it for `stopMinutes` (4) with the anchor more than 300 m (constant) from both pickup and drop is a
stop. Deduped by `SET NX` on `trip:safety:stop:<id>` for `stopDedupeMin` (10) minutes. A stop writes a `SafetyEvent`
STOP `{lat, lng, since, minutes, pushed}` and, for rides, pushes the passenger "Is everything OK?" (`type: safety`,
`kind: STOP`, `eventId`) and emits `safety.check` to their socket room. Parcels get the event only.

The answer: `POST /v1/trips/:id/safety-check {answer: OK|HELP, eventId?, lat?, lng?}` (the trip's passenger). It is
stored on the event (`answer`, `answeredAt`); HELP raises an SOS (source CHECK) and returns it. Passenger app: the
socket event or a tapped push opens the I'm OK / Get help sheet (`SafetyCheckSheet`, once per check, over any
screen; a tapped push reopens the ride first); Get help then opens P-17.

**Route deviation and night checks (28 Sep 2026, like Namma Yatri's `checkForDeviation`).** At booking the trip
**Pickup landmark:** the passenger app sends the reverse-geocoded pickup's landmark as `pickupLandmark` (optional,
≤ 120 chars) with `POST /trips`; it is stored on `Trip.pickupLandmark` (migration `20260928233000_trip_pickup_landmark`)
and the driver app shows it on the request card ("Near KG Hospital · 0.8 km away · 3 min") and D-16's pickup card.
The app only sends it when the server returned one (the API rejects unknown fields, so deploy the API first).
P-09 shows it under the pinned address and P-08 next to the pickup.

stores `Trip.routePolyline`: the encoded road route the fare quote already fetched from Google Routes, read with
`MapsService.cachedRoute` (Redis only, **never an extra Google call**; the same cache also serves P-10's
`/maps/route`). It is null without a Google key, for the measured demo routes and on a cache miss; then the trip has
no deviation check (stop detection and the night checks still run). At start the route goes into the ride hash; each
fix is measured to the route's segments (`distanceToPathM`, flat projection) and 3 fixes in a row
(`DEVIATION_FIXES`) more than `deviationM` (150; NY uses 50 m with road snapping, Coimbatore roads and phone GPS
need more) off is a deviation: a `SafetyEvent` DEVIATION `{lat, lng, offM, night, pushed}`, at most once per 10 min
(`trip:safety:dev:<id>`). The night window is IST `nightStartHour`–`nightEndHour` (22–5, wraps past midnight;
`night-window.ts`). At night a deviation more than 1 km off (constant) also pushes the passenger "Your driver
changed route. Is everything OK?" (same sheet, `kind: DEVIATION`), at most once per 10 min
(`trip:safety:devpush:<id>`). A night ride start records NIGHT_CHECK `{check: NIGHT_START}` and pushes "Share your
trip with a friend?" (the app opens the share sheet) unless the passenger has Auto-share on (the app already offers
it). Admin trip page: the GPS path map draws the quoted route dashed under the recorded path.

**Post-ride check (28 Sep 2026, like Namma Yatri's PostRideSafetyNotification).** When a ride that started or ended
in the night window is completed, the durable job `safety.arrival-check` (JobsService, keyed by the trip) runs
`SAFE_ARRIVAL_DELAY_MIN` (5) minutes later: it records NIGHT_CHECK `{check: SAFE_ARRIVAL, pushed}` and pushes the
passenger "Did you reach safely?" (`kind: SAFE_ARRIVAL`). The app opens the same sheet ("Yes, I'm safe" / "No, I need
help"); "No" is `POST /trips/:id/safety-check {answer: HELP, eventId}` → an SOS with source ARRIVAL, so admins are
pushed and it tops the SOS page (SOS is allowed up to 6 h after the trip). Parcels and daytime rides get no check.

Passenger app: P-18 "Share trip" shares the API link (WhatsApp, SMS, copy, the system share sheet). Until it has
loaded, or if it can't be made, it falls back to a Google Maps link to the vehicle. With **Auto-share trips** on
(Account › Safety, `User.autoShareTrips`), P-16 opens the share sheet once when the ride starts.

## 6b. Admin panel (apps/admin)

- **Stack:** Next.js 16 App Router (`src/`), React 19 Server Components, shadcn/ui + Tailwind v4, Recharts, Google Maps
  JavaScript API (`@vis.gl/react-google-maps`) + h3-js. Brand tokens mapped onto the shadcn CSS variables in `src/app/globals.css` (primary coral-600 `#D84315`,
  foreground navy-900, muted navy-500, border `#E2E8F0`, background `#F8FAFC`, 12 px card radius); Poppins (headings)
  and Inter (body) via `next/font`. Light theme only.
- **Admin sign-in (6 Dec 2026, migration `20261206090000_admin_email_login`):** `/login` → email + password →
  `POST /auth/admin/login` (`AuthService.adminLogin`); accepted only for ADMIN accounts (an `ADMIN_PHONES` number is
  made an owner again). A phone code never gives an ADMIN token: `loginRole` makes an admin a DRIVER (with a driver
  profile) or PASSENGER, and `POST /auth/verify` refuses `app: admin` (400). Sign-ins live in `AdminLogin` (`userId`, unique lowercase `email`, `passwordHash`: Node scrypt N=2^15, r=8,
  `core/auth/password.ts`), apart from `User` so the hash never rides along with a user row, and separate from
  `User.email` (the profile email). Passwords 8–128 characters (`src/lib/admin-login.ts` mirrors the API). Guards:
  "Wrong email or password" (401) for a wrong password, an unknown email or a non-admin alike (an unknown email still
  costs one hash), 10 wrong tries for one email in 15 min pause it for the rest of the window (429
  `ADMIN_LOGIN_PAUSED`), and 20 tries per IP per 15 min (`LIMITS.adminLogin`; the panel's own server is one IP for all
  panel sign-ins). Owners set and reset sign-ins in Team › Staff; each admin changes theirs in the account menu ›
  **Email & password** (`components/layout/my-login-dialog.tsx`). No email is sent (no mail service): a forgotten
  password is reset by an owner, or on the server with `printf '%s' '<password>' | docker compose exec -T api npx tsx
  prisma/set-admin-login.ts <phone> <email>` (`npm run admin:login -w @tamiltaxi/api -- <phone> <email>` locally),
  which also makes the account an owner. The JWT is stored by a Server Action in the httpOnly,
  `SameSite=lax` cookie `tt_admin_token` (cookie life = JWT expiry) and is never readable from client JS.
  `src/proxy.ts` (Next 16 proxy, formerly middleware) redirects to `/login` when there is no unexpired ADMIN token;
  any API 401 clears the cookies (`/auth/signout`) and returns to `/login?expired=1`. Logout is in the user menu.
  Dev login: give your admin a sign-in first with `npm run admin:login` (above), e.g. for **9000000001**.
- **Data access:** only from the server. `src/lib/api.ts` (server-only typed client, `API_URL` + Bearer token from the
  cookie, `cache: 'no-store'`), types in `src/lib/types.ts`. Mutations are Server Actions in
  `src/app/(panel)/actions.ts` (validate, call the API, `revalidatePath`, toast). Route handlers (all check the admin
  cookie): `/api/live` (live-map polling), `/api/heatmap` (heatmap filters), `/api/places` + `/api/places/[id]` (map
  search over the API's Places Autocomplete with the server key and Redis cache: no client Places billing),
  `/api/demand` (live demand snapshot, `?refresh=true` recomputes), `/export/{trips|drivers|payments}` (streams the CSV
  exports), `/auth/signout`.
- **Public live trip page (28 Sep 2026):** `/track/[token]` (outside the `(panel)` group; `proxy.ts` skips `track/`)
  shows a shared trip on the Google map (pickup green, drop navy, vehicle coral) with status, driver first name,
  vehicle, plate, ETA and how fresh the fix is. Server-rendered with the first read, then the browser polls the
  public route handler `/api/track/[token]` every 5 s while the trip runs (it forwards `X-Forwarded-For` so the API
  rate limits each viewer). Mapping in `src/lib/track.ts` (unit-tested). Ended / expired → "This trip has ended".
- **Sidebar (15 Oct 2026, `src/components/layout/nav.ts`):** 13 items in 5 collections; related pages are one item
  shown as route tabs (`page-tabs.tsx`, drawn by the shell above the page, hidden on detail pages; every old URL still
  works): Overview (Dashboard, Live map, Heatmap), Operations (Trips: All trips · Missed rides · Cancellation fees; SOS & support:
  SOS alerts · Support), People (Drivers: All drivers · Approvals · Documents; Riders: Riders · All accounts), Engage
  (Engage, since 9 Nov 2026 one hub for every message to riders and drivers, `app/(panel)/engage/`: Overview (7-day
  numbers, what is running, the latest messages) · Automations (push reminders with their messages and WhatsApp
  welcomes as flow cards, 6k and 6l) · Campaigns (6k) · In-app (announcements, splash and Home banners, 6j) · History
  (reminders, welcomes, sent campaigns and announcements in one list, `lib/engage.ts`); the old `/automations`,
  `/automations/campaigns`, `/announcements` and `/promos` links redirect there, `next.config.ts`),
  Setup (Cities & zones, Settings, Team: Staff · Roles (owners only), System: Server health · Audit log · Travel speeds). Each `NavItem` has `pages`; `activePage` / `activeNav` pick the longest
  matching href. Badges sit on their tab (Approvals, Documents, SOS alerts) and are summed on the sidebar item (Drivers
  = ready + photos + documents). Groups collapse (remembered per browser in `localStorage`, the open page's group
  always stays open); a collapsed group shows its count badges in the header. The Ctrl+K palette lists every tab with
  where it sits ("People › Drivers"). Before 15 Oct: 20 items in 7 collections, past the bottom of a 900 px screen.
- **Dashboard (1 Oct 2026):** "Needs attention" first: only the non-zero counts, each linking to its queue (SOS open,
  ready to approve, documents, photos, waiting for the photo from `GET /admin/approvals` counts; trips to review; open
  tickets), else "All caught up". Then **Today** (trips, active, fares, online, surging) and **People & places**
  (drivers by status, riders, blocked accounts, cities), the live map, hotspots, the 7-day chart and "Waiting for approval" (ready drivers, else uploads to review,
  with their checks). Every extra count is optional: a failing call hides it instead of breaking the page.
- **Global search (1 Oct 2026):** the top bar opens a palette (`src/components/layout/command-palette.tsx`; Ctrl+K /
  ⌘K or "/" anywhere): "Search <open list> for …" (All drivers when the page has no list), pages by name or group,
  then up to 5 drivers (name, phone ignoring spaces and +91, plate), accounts without a driver profile and trips (the
  `#E0TVH8TX` short id, a full id, pickup or drop) from `GET /v1/admin/search?q=` (≥ 2 chars) through the
  `/api/search` route handler. Arrow keys + Enter, results debounced 200 ms. Items built in `lib/palette.ts`.
- **Driver and rider pages kept apart (9 Nov 2026; first linked by tabs, 1 Oct 2026, `src/components/people/`):** the
  driver page `/drivers/[id]` shows only the driving side and the rider page `/users/[id]` only the riding side, with
  no tabs or links between them, even when one phone number is both. The rider page has no Driver profile card, no
  driver menu items and no role control for a driver's account (its badge reads Passenger); its History leaves the
  driver profile's changes out (`?side=rider`). Riders (`GET /admin/passengers`) lists passengers and drivers who
  booked at least one ride; All accounts opens a driver's row on their driver page. **Sign-up filter (12 Nov 2026,
  `?signup=`, `riderSignup()` in `list-filters.ts`):** the account is made when the OTP is verified, before the name
  step (P-05), so people who quit there (and driver-app sign-ins that never registered) had rows with no name. Riders
  shows `done` by default (a name or at least one trip, not deleted); `unfinished` = no name, no trips, not deleted;
  `deleted` = deleted accounts. The Dashboard's Riders count (`GET /admin/stats` `passengers`) counts `done`
  passengers only. Both pages keep the **More** menu
  (Edit details: name, email and, on the driver page, vehicle (offline only), work type, model, colour, plate, UPI ID;
  Send a push (driver app, rider app or both; "Not sent" when no phone is registered); Take offline (online drivers);
  Block / Unblock with a reason, which covers both apps) and the **Notes** card, which is still shared (notes are
  stored per user). Rider pages go back to All riders, admin accounts to All accounts. Approvals › Waiting on driver
  has **Remind** (a push prefilled with what is missing).
- **List views (1 Oct 2026):** All drivers: status tabs with counts (`counts` in `GET /admin/drivers`, the other
  filters applied), filters vehicle / online / gender (women drivers), sort newest / oldest / best rated / most trips /
  name, rating + trips column, Woman / Blocked / Paused tags. All riders:
  blocked / prefers women drivers / verified filters, sort by trips or name, Verified / Blocked tags. All trips: dates
  (today IST, 7 / 30 days → `from`), vehicle, sort by fare; rider and driver names link to their pages. Documents:
  search. Every list: 20 / 50 / 100 rows (`?pageSize`, kept in page links). API (`admin/list-filters.ts`,
  `ListQueryDto`): `sort`, `vehicle`, `online`, `gender`, `women`, `verified`, `from`, `to`; phone searches match the
  digits ("+91 98765 43210" finds +919876543210), plates typed without spaces match ("tn38ab" → "TN 38 AB");
  list rows select only what the tables show (drivers: no UPI id; trips: names and phones). Migration
  `20261001100000_admin_list_indexes`: Trip (createdAt), (status, createdAt) replacing (status); User (role,
  createdAt); Driver (status, createdAt), (createdAt); KycDocument (status, updatedAt).
- **Pages (older notes, same pages):** Overview: Dashboard (KPIs from `/admin/stats`, KYC queue, cities, blocked users, 7-day trips
  chart, pending KYC list, "Surging now" count → Live, Hotspots = top 5 pickup hexes named by reverse geocode (cached a
  day), mini live map), Live (full window width, 7 Dec 2026: a city picker (All cities too) that fits the map to the
  city's service area (its centre when it has none; the locate button fits it again) and shows only that city: drivers,
  trips (by pickup), riders and surge areas in its service area or nearest to it (`cityIdAt` in `lib/live.ts`), in the
  dots, counts and lists alike; the page opens on the city with the most drivers and trips online; online drivers by vehicle colour, busy = coral ring,
  names on hover, active trips, and riders whose app map was open lately as blue dots, fainter with age and haloed
  while the app is likely still open (≤ 2 min), from `GET /admin/live/riders` with a 15 min / 1 h / 6 h / 24 h
  window, staff with `riders.view` only; a summary card on the map (online, free, on a trip, searching, active
  trips, riders), the legend on the map, and a sidebar with tabs Drivers · Trips · Riders · Surge: a row shows its
  dot on the map, its chevron opens the page, and a dot clicked on the map opens its tab and highlights the row;
  optional service area, surge areas and demand heat; polls every 10 s; plus the **Demand vs supply** layer below), Heatmap
  (below). Operations: Trips (+ detail: route, fare breakdown, timeline, who got this ride, drivers near the
  pickup while it searches, parcel, tickets; OTP hidden), Drivers (+ detail: profile, vehicle, UPI, KYC verify/reject with reason, approve (asks first
  when checks are missing) / hold (optional reason) / reject (reason) / reactivate, approval checklist card,
  recent trips), Approvals (`/drivers/approvals`: tabs Ready to approve, Documents to review
  with inline Verify / Reject, Waiting for the photo (photo review or a reminder), Waiting on driver with what is missing, Photos to
  review; select ready drivers → Approve N; Auto-approve switch; sidebar badge = ready + photos), KYC queue (tabs by status plus **Expiring soon**, badge count in the sidebar; Verify asks for the valid-until date, a verified document shows "Valid until …" (amber within 30 days) and **Change date**; the Dashboard's "Documents expiring" links to the tab),
  Passengers, Users (role tabs, blocked filter; detail: role change, block with reason / unblock, contacts, saved places,
  trips, tickets), Support (status changes; Resolved asks for a message to the user, see "Support replies"). Configuration: Zones (`/cities`: list, add city with map picker;
  `/cities/[id]`: service-area painter with paint / erase / circle fill / clear / undo-redo and faint viewport hexes,
  zones editor painted on the map with outside-area warning, per-city fares with preview calculator, city settings and
  delete), Settings (pricing, dispatch, support phone),
  Announcements. Finance: Cancellation fees (report of fees owed and collected, 6). System: Audit log (expandable JSON). Every page has `loading.tsx` skeletons,
  `error.tsx` (retry) and empty states.
- **Maps (Google Maps JavaScript API):** `src/components/map/google/tamiltaxi-map.tsx` wraps `APIProvider` (`language=en`,
  `region=IN`) + `Map` with a light JSON style (land `#EEF0F3`, white roads, water `#D5E5F1`, parks `#DDEBD8`, POIs,
  transit and local-road labels off, navy-500 labels with a white halo; neighbourhood names only at zoom ≥ 14) and a
  Map / Satellite (hybrid) toggle. No Map ID (JSON styles can't be combined with one), so markers are `Data` points /
  symbols, not AdvancedMarker. Hexagons are GeoJSON features (from `cellToBoundary`, [lng, lat]) on one
  `google.maps.Data` layer per layer, diffed so painting touches only changed cells. If the key is missing or Google
  calls `gm_authFailure` (e.g. **Maps JavaScript API not enabled**), the map area shows "Enable the Maps JavaScript API
  for this key in Google Cloud → APIs & Services → Library". Google adds local-script (Tamil/Malayalam) names on India
  tiles for every language/region combination tried, so clutter is reduced in the style instead.
- **City page (`/cities/[id]`, 1 Nov 2026):** the whole window wide (`AppShell` drops the 7xl cap on `/cities/<id>`),
  link tabs `?tab=` overview (default) · area · zones · drivers · fares · pricing · settings, each loading only its
  own data. **Drivers**: the drivers whose home city it is, with All drivers' status tabs, filters and table
  (`components/people/drivers-table.tsx`, shared) and a link to the ones without a city. `Driver.cityId` (nullable,
  set null when the city is deleted) is set by `POST /drivers/me/online` when empty (the city of that point), by
  `PATCH /admin/drivers/:id/profile {cityId}` (null clears; unknown 400) and, for drivers before the migration, from
  their latest trip's pickup; `GET /admin/drivers?city=<id>|none` filters. Dispatch doesn't use it.
  **Overview**: bookings today (missed today), drivers online now inside the service area, missed share over 7 days,
  average wait for a driver (search start to accept, 7 days) and a zones table with the same per zone.
  `GET /v1/admin/cities/:id/stats` (`admin-city-stats.service.ts`): trips by pickup hexagon (res 8, rolled up to the
  city's resolution) from the last 7 days, missed by `MISSED_SQL`, online drivers by their `driver:alive` position; the
  Zones tab shows the 7-day line under each zone.
- **Zone rules (1 Nov 2026, migration `20261101180000_zone_rules`, `geo/zone-schedule.ts`):** `Zone.days` (0 = Sunday,
  IST; [] = every day), `startMinute` / `endMinute` (IST minutes, [start, end); null = all day; start after end runs
  past midnight and belongs to the day it starts on), `startsAt` / `endsAt` (null = open-ended), `vehicleKinds`
  (SURGE: only those; [] = all) and `blockPickups` / `blockDrops` (NO_SERVICE; both by default). `GeoService.locate`
  keeps only the zones live now (`isZoneLive`): `isServiceable` = pickups allowed, `canDrop` = drops allowed (a local
  booking needs both), `multiplier` = every vehicle's, `vehicleMultipliers` = vehicles a vehicle-only surge covers
  (`multiplierFor(info, kind)` in fares); `GET /v1/cities/:id/service-area` lists only live zones with the new fields.
  Checks (400): hours as a pair, the end after the start, a no-service zone stopping something. **Surge now**:
  `POST /v1/admin/cities/:id/surge-now {name?, multiplier 1.05–1.5, hours 1–12, zoneId?, vehicleKinds?,
  notifyDrivers?}` (owners and the city's admins) makes a SURGE zone from now until now + hours over the service area
  or the zone's cells; with `notifyDrivers` the city's approved drivers of those vehicles get an `account` push
  (`kind: surge_now`, "Fares ×1.3 in Coimbatore until 6:30 pm"); over one zone only those who could get there (see
  "near the zone" below); returns `{zone, notified}`. Admin: the zone form's
  **When it counts** (day chips, hours, start / end), **Vehicles** (surge) and **What it stops** (no service); each
  zone shows its schedule, Live now / Off now / Starts later / Ended and **End now** for a dated zone; the city header's
  **Surge now** dialog (×1.1–1.5, 1–6 h, the whole area or a zone, vehicles with autos left out because they charge
  the government fare, "Tell the drivers"). The apps get only live zones; the Play builds ignore the new fields.
  **Busy-zone nudges** (`automations/zone-nudges.service.ts`, migration `20261101200000_zone_nudges`): `Zone.nudgeDrivers`
  (DEMAND / SURGE, off by default; the zone form's "Nudge drivers when it's busy"). Every 5 minutes (job
  `nudge.zone-scan`) a live zone is busy when at least 2 rides picked up there in the last 15 minutes are searching or
  missed (`MISSED_SQL`) and at most 1 free online driver is inside; then the city's approved offline drivers **near
  the zone** get an `account` push (`kind: zone_busy`, "Riders are waiting: <zone>"). Near the zone
  (`driversNotFar` in `drivers/last-location.ts`, 10 Nov 2026): the last GPS fix (`driver:lastfix`) inside the
  zone's rectangle widened by `maxSearchRadiusKm` (15 km, the dispatch reach), or no fix in 30 days (where they are is
  unknown, so they are kept), so a big city's drivers across town (Ennore for a Tambaram zone) aren't told. Never in the reminders' quiet hours
  (`reminderQuietStartHour`–`reminderQuietEndHour`), a zone at most every 30 minutes, a driver at most once an hour
  (Redis `nudge:zone:<id>`, `nudge:driver:<id>`). **Meeting spot** (migration `20261101210000_zone_meeting_point`):
  `Zone.meetingPoint` (PICKUP_POINT, 3–80 characters); a trip booked from inside a live pickup point stores
  `pickupLandmark` = "Meet at <spot>" (`meetingLandmark`, before the app's landmark), which the driver app already shows.
  An entry fee and a first-come driver queue at pickup points are on the ROADMAP (they need app and dispatch changes).
- **Zones editor (`/cities/[id]`, Service area and Zones tabs; `src/components/map/editor/`):**
  - Hexagon size per zone (4 Nov 2026): a zone uses the city's resolution or finer, up to res 10 (the form's
    **Hexagon size**: City size, Fine one level down ≈ 400 m across, Finest two levels ≈ 150 m), so it can leave out
    streets the city's ~1 km hexagons take in. Switching size splits the drawn hexagons into their children (or
    merges them back), so nothing drawn is lost; the list says "fine cells". All of a zone's cells share one
    resolution; the API (`zoneCells`) refuses coarser than the city, finer than `MAX_ZONE_RESOLUTION` (10) or mixed.
    Pricing, no-service, pickup points and the driver map match each zone at its own resolution (`zoneHolds`); zone
    stats and busy-zone nudges count trips by the res 8 hexagons a fine zone touches (trips store res 8 pickups) and
    drivers exactly. This also fixed zone stats in res 9 cities (Tiruppur), which were always 0.
  - City boundary (3 Nov 2026): every admin map with cities (the city page's Service area and Zones tabs, Heatmap, Live
    map, the Dashboard's map, Travel speeds) outlines each city's limits by default with **Google's own boundary**, the
    line Google Maps draws: a rose line, no fill (a white wash inside hid the roads; `CityBoundaries`, data-driven styling on the
    `LOCALITY` feature layer, styled by `City.placeId`; under the hexagon layers). The editors' Layers menu has a
    "City boundary" switch. Needs `NEXT_PUBLIC_GOOGLE_MAP_ID`; without it the maps look as before and show no boundary.
    `City.placeId` is the Geocoding result typed `locality` for "<name>, <state>, India", looked up when a city is made
    or renamed and at API start-up for cities without one (null when Google has no such locality: no outline).
    One-time setup in Google Cloud (the browser key's project): (1) Google Maps Platform › Map Styles › Create style ›
    JSON tab: paste or upload `apps/admin/src/components/map/google/cloud-map-style.json` (`TT_MAP_STYLES` in the new
    cloud-styling JSON format, with `"variant"` and `"styles"` ids; the old featureType array isn't accepted there, and
    `visible` takes no keyzooms, so neighbourhood names follow Google's default at every zoom), Apply; switch on the **Locality** feature layer; save and
    publish. (2) Map Management › Create map ID: type JavaScript, **Vector**; attach the style. (3) Put the ID in
    `NEXT_PUBLIC_GOOGLE_MAP_ID` and rebuild the admin. With a Map ID the browser uses the Cloud style, not
    `TT_MAP_STYLES`: change both files together, then paste the JSON again in Google Cloud. Done 3 Nov 2026: style
    `tamiltaxi-ui-map-layer`, Map ID `tamiltaxi-admin` (the ID itself is in `apps/admin/.env.local` and the server's
    `.env`, both git-ignored). The owner then chose Google's own look, like Google Maps (coloured roads, water, parks
    and places, not clickable): the style is just `{ "variant": "light" }`; `TT_MAP_STYLES` is only the look without a
    Map ID. The boundary is a line only (a white wash inside hid the roads). **Places switch:** a Map ID's style is
    fixed once the map is made, so hiding shops, hospitals and temples uses a second Map ID whose style is
    `cloud-map-style-no-places.json` (place labels and icons off; park areas stay): the Layers menu's "Places" item and
    the Heatmap's "Places on/off" button swap the ID and make the map again (it fits its view again). The choice is
    kept per browser (`localStorage` `tt-map-places`, `places-pref.ts`) and applies to every admin map. Without WebGL a browser falls back to
    raster tiles: no boundary.
    Automatic fits (`FitCells`) stop at zoom 14 (vector maps would otherwise zoom one busy hexagon to street level).
  - Zones tab: search and map ↔ list (10 Nov 2026): **Search zones** at the top of the list filters by part of a name
    or a kind ("2 of 100 in Chennai"; Escape clears; "No zones match" with Clear search). A zone's name label on the
    map is a button (`ZoneLabels onSelect`, keyboard too; the map ignores the click): the list scrolls to that zone
    (clearing a search that hides it; a long way jumps, a short one glides) and highlights it. A click on a list row
    (not its switch or buttons; the name is a button for the keyboard) moves the map to the zone (`showCells`: fit its
    hexagons, no closer than zoom 16). Either way the zone is highlighted in the list (coral) and on the map for 2.5 s.
    The Service area tab's and the heatmap's labels stay plain.
  - Zones tab layout (2 Nov 2026): the zone list on the left (360 px, 400 px on very wide screens), the map on the
    right; on phones the list comes after the map. The list column is exactly the map's height and only the list
    scrolls (thin scrollbar that stays visible, a fade at the bottom while more zones are below); the page doesn't.
    While a zone is edited its form takes the column and scrolls on its own; the list comes back on save or cancel.
  - Find: search box on the map (debounced 300 ms, ≥ 3 characters, one session token per search, then details) → flies
    to zoom 15 with a marker; "Add area around here" / "Remove" fills a circle of the chosen radius there.
  - Tools: Paint / Erase with a 1, 7, 19 or 37-hex brush (k-rings 0–3), click-drag painting with pointer events (mouse,
    touch, pen; map panning is off while painting, the wheel still zooms) and a hover preview outlining exactly the
    hexes that will change (coral = add, red = erase) with a +n / −n count. Draw area: click points, double-click or
    click the first point to close, then "Add to" / "Remove from" (h3 `polygonToCells` at the city resolution;
    estimated first and refused above 20,000 hexes). Circle: click a centre, pick a radius. Undo / redo for every stroke.
  - Layers: Service area / Zones / zone labels / hex grid (outlines only, zoom ≥ 13, viewport only) / demand heat
    (pickups, drops, unmet, fares; last 30 days, drawn under the other layers). Fit to service area (outlier-trimmed
    bounds, so a stray hex doesn't zoom out the map), fullscreen, map height = viewport minus header (min 600 px).
    Full screen takes the page's side content along (`HexWorkbench` `panel`): the zone list or the zone form on the
    left of the Zones tab, the save card and help on the right of the Service area tab; the map stays mounted (same
    view, no new map load) and Esc returns to the page as it was.
  - Zone labels: short pill (name, coloured dot, "1.2×" for surge) at the centre of each zone's largest cluster,
    shown from zoom 13 and skipped when they'd overlap a higher-priority label (live zones first, then ones outside
    their hours, ended or paused ones last; larger zones first within each); full name, kind and multiplier on hover.
  - Colours (2 Nov 2026): the zone's kind sets its colour (`ZONE_COLORS` in `lib/zone-label.ts`: surge red, demand
    violet, pickup point cyan, no service dark slate), so the map reads the same in every city; there is no colour
    picker and the admin ignores the stored `Zone.color` (new zones still save their kind's colour). Each zone and the
    service area get one solid line round the whole shape (`HexOutline`, h3 `cellsToMultiPolygon`) with faint lines
    between their hexagons. Zones outside their hours or not started yet fade; ended or paused ones are an edge only;
    live zones draw on top. On the Zones tab, the heatmap and the live map the service area is a slate edge and a faint
    wash (`SERVICE_AREA_STYLE` / `SERVICE_AREA_EDGE` in `components/map/colors.ts`), not a hexagon grid, so roads and
    names stay readable; the zone being edited has a navy edge. The Service area tab keeps a light coral wash (14 %)
    with a solid edge.
  - Zone cells outside the service area get an amber outline and a "remove outside hexagons" action.
  - Shortcuts (help popover on the map): **P** paint, **E** erase, **D** draw area, **C** circle, **H** or hold
    **Space** pan, **[** / **]** brush size, **Esc** cancel, **Ctrl+Z** / **Ctrl+Shift+Z** undo / redo.
- **Demand vs supply (Live page, on by default):** res-7 hexes from `GET /v1/admin/demand` (recomputed by the API every
  60 s; the page polls every 30 s, "Refresh" forces `?refresh=true`): busy = amber, high = coral / red, normal cells
  hidden; "1.2×" pills on surging cells with the same collision rule as zone labels; hover shows bookings, free drivers,
  ratio and multiplier. Side card "Surging now" lists cells by multiplier with fly-to.
- **Settings (`/settings`, two panes since 15 Oct 2026):** "Find a setting" and a section list on the left (a select
  on phones), one section's card on the right, the section kept in `?section=`. Searching (label, hint or key; a
  matching section name keeps the whole section) lists matches across sections with counts. One draft for the whole
  form (`src/components/settings/settings-kit.tsx`, shared with Engage › Automations), so switching sections keeps
  edits; sections with edits show a count; the save bar (what is unsaved and where, Discard, Save) sticks to the
  bottom while there are unsaved changes. The reminder keys are edited on Engage › Automations, not here. Renders every key `GET /v1/admin/settings` returns: "Pricing & surge"
  (dynamicSurgeEnabled, surgeSensitivity, demandWindowMin, surgeMinRequests, maxMultiplier, currentMultiplier,
  autoNightMultiplier / autoNightStartHour / autoNightEndHour "Auto night fare", with the
  formula and a live example: ratio 3 → 1 + 0.1 × 2 = 1.2×), "Dispatch & ETA" (batchWindowMs, useRoadEta,
  historicalEtaMinTrips, searchRadiusKm, maxSearchRadiusKm, searchExpandSeconds, offerSeconds, offerFanOut "Drivers asked at once" (1–10), maxCandidates, maxReassigns), "Driver
  ranking" (rankEnabled, rankWeightAccept, rankWeightCancel, rankMaxPenalty, rankIdleMaxBoost, rankIdleFullMin, rankMinOffers), "Driver
  approval" (driverAutoApprove), Support, and any new key in
  "Other" (typed from the API value). Only changed keys are sent; values are validated client + server side.
- **Trip page GPS path (28 Sep 2026):** finished trips show driven vs quoted km, km to the pickup, GPS points and mock
  fixes, and draw `pathPolyline` (decoded in `lib/polyline.ts`) with the booked pickup / drop on the Google map. A
  flagged trip has "Mark reviewed" (optional note) → `PATCH /admin/trips/:id/review`.
- **Who got this ride and offers by hand (11 Dec 2026):** the trip page's **Who got this ride** card (`#dispatch`,
  next to the timeline) lists the search rounds (radius, drivers in range and eligible, repeats) and every driver the
  trip went to, in time order: plate, km and minutes to the pickup, how it ended (accepted, declined, no answer,
  released, closed, skipped busy / full) and after how many seconds, and "Offered by hand by …"; a line on top says
  how long the wait was. While a trip is searching or scheduled, staff who may see drivers (`drivers.view`) get
  **Drivers near the pickup** (full width on top): up to 20 drivers nearest first with their state, a Call link and, for staff with `trips.manage`, **Offer this
  ride** (refused offers show the API's reason; a scheduled trip can't be offered until its search starts). Both
  refresh every 10 s while the trip searches (`components/common/auto-refresh.tsx`, shared with the SOS page). API:
  "Dispatch log and offers by hand" in 6.
- **Travel speeds (`/travel-speeds`, System):** `GET /v1/admin/hex-stats?res=9|8|7&hour=&sort=busiest|slowest|fastest&used=true`.
  Tabs for hex size (street res 9 / neighbourhood res 8, default / district res 7, with row counts); filters for IST hour,
  sort and "only pairs used for ETAs". KPIs: **ETA error** (recent 14 days of finished trips replayed through the learned
  speeds: MAPE, ± minutes, bias; in-sample, so an upper bound), **trips with a learned ETA** (coverage), **rush-hour
  slowdown** (8–10 am / 5–8 pm vs rest, time-weighted), rows at this size + "Rebuild now". Speed-by-hour chart over all
  rows at the size (rush hours darker, trips line, whole-day average), a "Where ETAs come from" table (street / neighbourhood /
  district pair, all-day average, fallback: share, ± min, % error), top 50 pairs (place names for every hex via cached reverse
  geocode; "rush", "used", **vs hour avg** %), and a map with two modes: selected pair, or **slow areas** (speed of trips
  leaving each hex on the heat ramp, hour filter applies).
- **Server health (`/system`, 1 Nov 2026):** `GET /v1/admin/system` (`admin-system.service.ts`): the machine the API
  runs on (in Docker the EC2 host's load average, `MemAvailable`, root disk and uptime), the API process (RSS, uptime),
  Postgres (size, connections of `max_connections`), Redis (`used_memory`, keys), usage counters and the newest entry
  of `BACKUP_DIR` (name, modified time, size of the files in it). **Usage counters** (`core/usage/usage.service.ts`):
  `UsageService.count(metric, n)` adds to Redis hashes `usage:d:<IST day>` (40 days) and `usage:m:<IST month>` (400
  days), never throwing; `GoogleMapsClient` counts each successful call by SKU (`maps.autocomplete`,
  `maps.place_details`, `maps.geocode`, `maps.routes` ETAs, `maps.routes_pro` fare routes, `maps.matrix_elements` per
  element) and `PushService` counts `push.sent` / `push.failed` (FCM results). The page: CPU / memory / disk meters
  (amber from 70%, red from 90%), **Google Maps this month** (today, month, free calls a month from
  COST_AND_SCALING.md §3, the share used and "On pace for" the month's projection from day 3), push sent and failed
  (amber from 5% failed, red from 20%), database and Redis, and the last backup (amber after 2 days, red after 7 or
  none). Counting started with this deploy, so the first month is partial; the Google Cloud console is the bill.
- **Missed rides (`/trips/missed`, 1 Nov 2026):** riders who got no driver (see "Missed trips" in 6): Today / 7 / 30
  days; Missed (share of bookings), No driver found, Gave up waiting (median wait); **When riders miss out**, bookings per
  IST hour stacked as got a driver (slate) and missed (coral); **By vehicle** and **Where** (top pickup hexes with their
  place names) with a share bar; **Riders to call back** (phone as a `tel:` link, what happened and after how long, "Got
  a ride" or "No ride"), paged. "Open on heatmap" opens `/heatmap?metric=unmet&when=…`. The Dashboard's **Missed today**
  tile (coral when above 0) links here.
- **Heatmap (`/heatmap`):** H3 choropleth of `GET /v1/admin/heatmap` (metric pickups / drops / unmet demand / fares ₹;
  `?metric=` and `?when=today|7d|30d` pick the first layer,
  date presets Today / 7 / 30 days / custom, hour-of-day range with Morning 7–10 and Evening 17–20 presets, ride/parcel,
  vehicle, resolution Street 8 / Area 7 / District 6), colour-blind-safe yellow → coral → deep red ramp at 0.65 opacity,
  legend, hover tooltip (value, share, rank), Top 10 list (fly to), totals and a 3-hour bucket chart. Select hexes (click
  / Shift-click / "Select top 10") → **Create zone** (SURGE or DEMAND, city detected from the cells, converted to the
  city's resolution) or **Add to service area**; unmet demand outside every service area has a dashed amber outline.
  Filter changes are debounced 300 ms. **City picker (7 Dec 2026):** the page uses the full window width and opens on
  the busiest city in its first layer (All cities is one more choice). Picking a city fits the map to its service area
  (its centre without one; the locate button fits it again) and counts only that city: each hexagon goes to the city
  whose service area holds its centre, else the nearest one (so demand just outside counts for it). Totals, legend,
  colours (value ÷ the city's busiest, `scopeHeat` in `lib/heat.ts`), Top 10 and the hour chart (its buckets now at
  res 6, split the same way) are then the city's own. The legend sits clear of Google's logo.
- **Monorepo:** `apps/admin/turbo.json` extends the root pipeline with the admin's inputs (`src/**`, `test/**`);
  `analyze` = `next typegen && tsc --noEmit && eslint` (generated `src/components/ui/**` is not linted).

---

## 6f. Vehicle tiers (1 Oct 2026)

Ride tiers, in the order the vehicle list shows them (`FARE_RULES` key order = `VehicleKind` order):

| Tier | `VehicleKind` | Seats | base / km / min / min fare | Served by |
|---|---|---|---|---|
| Bike | `BIKE` | 1 | 12 / 5 / 0.15 / 25 | bikes and scooters |
| Scooty | `SCOOTY` | 1 | 14 / 5.5 / 0.2 / 28 | scooters |
| Auto | `AUTO` | 3 | 5 / 25 / 0 / 50 | autos |
| Parcel on Scooty (goods list) | `SCOOTY_PARCEL` | 20 kg | 12 / 5.5 / 0.1 / 32 | scooters with Parcels on |
| Parcel on Auto (goods list) | `AUTO_PARCEL` | 100 kg | 5 / 25 / 0 / 55 | autos with Parcels on, goods 3-wheelers |
| Mini | `CAB` | 4 | 48 / 15 / 1.5 / 90 | hatchbacks |
| Sedan | `SEDAN` | 4 | 58 / 18 / 1.8 / 110 | sedans |
| SUV | `SUV` | 6 | 80 / 24 / 2.2 / 150 | SUVs / MUVs |

Demo route (Gandhipuram → Brookefields, 4.2 km): ₹35 / 39 / 110 / 132 / 158 / 210. Admins can override every
tier per city (City › Fares).

- **Government auto fare** (owner, 1 Nov 2026): autos charge the Tamil Nadu fare from G.O. Ms. No. 366, Home
  (Transport-I), 27 Oct 2026, which replaced G.O. Ms. No. 611 of 2013 (₹25 for 1.8 km, ₹12 a km): ₹50 for the first
  1.8 km, then ₹25 a km, no time charge, waiting ₹1 a minute, 1.5× at night (10 pm to 5 am). The engine needs no
  "included km": base 5 + 25 × km is exactly ₹50 at 1.8 km and ₹130 at 5 km (the order's example), and the ₹50
  minimum covers anything shorter. **Parcel on
  Auto** is the auto rate with a ₹55 minimum. Shared cases in `fare_cases.json` pin ₹50 / ₹130. Fare lines skip a
  ₹0 time charge (P-11, P-22, D-23b) and the Rate card skips a ₹0 per-minute rate. Side effects: beyond about 9 km an
  Auto costs more than a Mini (₹15 a km plus time), and beyond about 5.5 km a Parcel on Auto costs more than the goods
  3-wheeler (ROADMAP "Cab and 3-wheeler fares next to the government auto fare"). A city override in City › Fares
  still wins, so check a city's Auto rows there. Play builds made before this show "× ₹9" next to the distance on P-11
  (the per-km note comes from the app) until the next app release.
- **Night fare for autos** (owner, 1 Nov 2026, from the same G.O.): Auto and Parcel on Auto
  (`NIGHT_FARE_KINDS`) booked from `autoNightStartHour` (22) to `autoNightEndHour` (5) IST pay the whole fare, the
  minimum included, × `autoNightMultiplier` (1.5; 1.0 = off; admin Settings › Pricing & surge, 1.0–2.0):
  floor(max(minFare, base + distance + time) × 1.5), so the demo route is ₹165 and a short hop ₹75. It **replaces**
  the peak price when it is higher (with the 1.5 cap, always) and never stacks with it. The hour is the booking time
  (`FaresService.nightMultiplier` → `quoteFare({night})` in `quoteAll`, `quoteOne`, `quoteOnRoute`; the fare is locked
  when booked). It rides on the peak line so the lines still add up in older apps: `multiplier` is the night one,
  `peakCharge` the night charge and `night: true`; P-11, P-22 (and its receipt), D-23b and the admin trip page label it
  "Night fare" (older Play builds say "Peak time 1.5x"). The Rate card's auto tabs show "Night fare · Booked 10 pm to
  5 am: the whole fare, instead of peak · 1.5×" from the card's `autoNight` (null while off). Mock mode has no night
  fare. Shared cases in `fare_cases.json` (`input.night`) cover night, night over a lower peak, a higher peak over a
  lower night multiplier and off.

- **`CAB` is "Mini"** (the hatchback); the enum value kept its name so older app builds and stored trips still work.
- **No Auto Priority (removed 13 Nov 2026).** It was a booking tier autos served at 1.2× the auto fare, a few ranking
  minutes ahead in each dispatch batch. Migration `20261113190000_remove_auto_priority` turns its trips into Auto trips
  (fares kept), drops it from "Book any" lists and surge zones (a surge for it alone becomes an Auto surge), deletes
  its per-city fares and removes the enum value. Every trip in a batch now ranks by ETA alone (`batch-assign.ts`).
- **Who serves what** (`vehicle-match.ts` `driverKindsFor`): Bike ← bikes + scooters; Goods bike ← goods bikes +
  bikes + scooters (Parcels on); Parcel on Scooty ← scooters (Parcels on); Parcel on Auto ← autos (Parcels on) + goods
  3-wheelers; everything else only its own vehicle (no cab upgrades). A driver who doesn't serve
  the booked tier takes the trip as an added one they serve (`servedAs`): an auto on a parcel as `AUTO_PARCEL`.
- **Parcel on Auto** (3 Oct 2026, like Rapido's "Parcel on 3-wheeler"): a booking tier in the goods list, up to 100 kg
  inside the auto, nothing on the roof; auto fare rates (per city in City › Fares). Migration
  `20261003140000_auto_parcel`. Not a driver vehicle (`DRIVER_VEHICLE_KINDS`, admin, `isDriverVehicle`).
- **Parcels in town like Porter** (owner, 18 Oct 2026): the goods list is Bike, Scooty, Auto, 3-wheeler, Mini truck,
  Pickup (Porter: 2 Wheeler, Scooter, Mini 3W, 3 Wheeler, Tata Ace, Pickup 8ft).
  - **Parcel on Scooty** (`SCOOTY_PARCEL`, migration `20261018060000_scooty_parcel`): a booking tier, up to 20 kg on
    the footboard and seat, a little above the goods bike like the Scooty ride; served by passenger scooters with
    Parcels on, never bikes or goods bikes. Not a driver vehicle. Picture `goods_scooty.webp` (the scooty with the
    goods bike's box, `scripts/vehicle_icons/build.py`). A 5–20 kg parcel picks it on PP-06 (the goods bike carries
    10 kg). Driver Services: "Parcels up to 20 kg on your scooty"; the Rate card has Parcels and Bike parcels tabs.
  - **No truck in town:** `inTownKinds` (fare-rules.ts) leaves `TRUCK` out of the parcel quotes, "Book any" and
    the parcel map's nearby vehicles; booking a truck parcel in town is refused (400 "Trucks go with Packers & Movers
    or to another town"). The truck stays for Packers & Movers (2 and 3 BHK) and goods to another town, and its
    in-town rates still price a move's transport. Apps: `Seed.goodsVehicles` has no truck (`Seed.allVehicles` does);
    a truck driver's main service on Services reads "Big loads: Packers & Movers and goods to another town".
- **Goods go by weight only** (owner, 3 Oct 2026): "Up to 750 kg" everywhere, no load-bed lengths ("5 ft bed") and
  the truck is just "Truck".
  `asVehicle` keeps the booked tier when the driver can serve it (a scooter on a Bike
  ride) even if the rider also added that driver's own tier with "Book any".
- **Migration** `20261001200000_ride_tiers` adds the enum values (`ALTER TYPE … ADD VALUE … AFTER`). Test drivers: `+919100000801` scooty, `…901` sedan, `…902` SUV.
- **Admin:** labels (Mini, Sedan, SUV, Scooty), map colours, list filters; driver filters and edits use
  `DRIVER_VEHICLE_KINDS`.
- **Apps:** `VehicleKind` gains `scooty`, `sedan`, `suv` (ride tiers stay before `goodsBike`, so
  `isGoods` still works), with `isTwoWheeler` (bike, scooty, goods bike: two-wheeler routes, "Parcels too") and
  `isDriverVehicle`. `Seed.rideVehicles` lists the six tiers (labels: Mini for `cab`). P-10 shows every tier, D-04
  shows all ride and goods vehicles three to a row, D-05 offers Bike, Scooty, Auto, Mini, Sedan and SUV; S-01 suggests
  the two nearest tiers.
- **Vehicle pictures:** `VehicleArt(kind)` (tamiltaxi_ui, default 56 × 40 dp) draws the vehicle's miniature from
  `assets/vehicles/<kind>.webp` (`VehicleKindUi.artAsset`); a vehicle without one would show the coral symbol over a
  ground shadow. Used on P-10 (`VehicleOptionCard.art`), P-11, P-12, P-07 (More ways tiles), PP-01 / PP-06 / PP-07
  (`ParcelVehicleArt`), D-02, D-04, D-05, D-07 and the design board. Since 5 Oct 2026 every vehicle is a soft
  3D miniature in one style (white body, one coral accent, charcoal instead of black, no logos or text, front
  three-quarter view pointing right like the other ride apps), made with the ChatGPT image model from the brief in
  `scripts/vehicle_icons/prompt.md` as transparent sprite sheets kept local in `docs/design/vechile/`.
  `scripts/vehicle_icons/build.py` finds each vehicle by the empty columns around it, mirrors it, scales it into a box
  per class (two-wheelers smaller than cars) on one 336 × 240 px canvas with one wheel baseline and the same soft
  shadow, and writes WebPs (~15–20 KB each; sharp up to the 96 dp driver cards), with copies in
  `docs/design/assets/vehicles/`. The goods bike has its own picture (delivery box). Pink Taxi copies (`<kind>_pink.webp`, the coral
  accent turned pink, autos with pink canopies) exist for the six ride tiers: `VehicleArt(kind, pink: true)`.
  Since 13 Oct 2026 a third sheet (travel modes) gives the Home Rental and Outstation tiles their pictures:
  `way_rental.webp` (stopwatch) and `way_outstation.webp` (suitcase): the prop big and in front, the same sedan behind
  it pointing right (Ola's tile layout, our colours and style), same canvas and shadow.
- **Ride and goods lists (P-10, PP-06, P-34 / P-35):** `VehicleOptionCard` is a 60 dp row like Rapido's and Uber's:
  56 × 40 dp miniature, name 15 sp (`listTitle`), "3 min away · Drop 9:24 PM" 13 sp grey (`listMeta`), fare 16 sp
  tabular (`price`); no box of its own, only the selected row has a white fill and a 1.5 dp outline (`accent`: coral,
  pink for Pink Taxi), and its ⓘ (`onInfo`) opens P-11 fare details. P-10 (13 Oct 2026, like RedTaxi / Ola): the
  map fills the screen and the sheet (`DraggableScrollableSheet`) opens high with the route fitted in the map above it,
  under the back button and the places pill; drag it down for more map. **Like Namma Yatri's (13 Nov 2026):** the
  pickup (13 sp, grey) over the drop (15 sp, bold) in a 42 dp pill as wide as the names beside a 42 dp back button
  (`_PlacesPill`; a tap opens P-08 "Plan your ride" to change either), "⤳ 4.2 km · ◷ 14 min" under "Choose a ride" in the sheet (`_RouteFacts`; was a chip
  at the top right of the map), and on the map only a pin at each end (`TtMap.placePins`: `RoutePickupPin`, a 24 dp
  navy rounded square with a person on a short stem into a navy dot; `RouteDropPin`, a navy one with a flag on a
  10 dp stem; one colour for both, as Namma Yatri's; were the place name chips). **Since 13 Nov 2026**
  (like Namma Yatri's Choose a ride, whose sheet opens at about 0.70) the sheet opens at 0.72 of the screen and stops
  there or at 0.42 (were 0.5 and 0.86), and once it has rested at a stop for 200 ms the map is padded by it, so the
  Google camera animates the whole route into the map left above the sheet at either stop (the camera goes after the
  new padding, see "Fits above a sheet" in 7a). The map stays still while the sheet is dragged (re-padding the platform map on
  every frame stutters, as on P-07). For a day before (12 Nov 2026) the map stayed padded by the half sheet at every
  height, because the old 0.86 stop left too thin a strip and the re-fit slid the route out of view; "Cash / UPI" and
  Book stay pinned under the list (was a fixed sheet taking 70 % of the screen with the route in a thin strip). The
  header is one 40 dp row, "Choose a ride" with the "For me ▾" chip; women riders get the **Pink Taxi** strip under
  it (pink car, switch; on: "Women first" / "Women only" and the whole list turns pink); "Cash / UPI · Pay driver
  directly" (36 dp) sits above Book. Since 5 Oct 2026 (was 72 dp outlined cards, a 22 sp title, a Fare details link,
  a separate Riding chip row and a large Butterfly card under the list).
- **Book Any on P-10 (5 Oct 2026, like Ola / Namma Yatri):** a first row for the nearest Auto, Mini, Sedan or SUV
  (auto-and-car picture, "3–6" seats, the fare range "₹130–₹420"; ⓘ explains). Choosing it books the cheapest of
  them (`RideFlowController.selectBookAny`, `bookAnyQuotes`) and, right after booking, adds the others with the
  existing "Book any" call (`POST /trips/:id/also`, up to `MAX_ALSO_KINDS` = 3); the first driver of any of them to
  accept takes the ride at that vehicle's locked fare (`alsoFares`). No API change; P-12 says "Finding a nearby
  Auto, Mini, Sedan or SUV…". Rentals and outstation have no Book Any.
- **Nearby vehicles on the rider's maps (RedTaxi / Rapido style):** `GET /v1/drivers/nearby?lat&lng[&trip=PARCEL]`
  (signed-in users) → `{vehicles: [{id, kind, lat, lng, heading}]}`: up to 15 free drivers within 3 km, at most 4 of
  each vehicle so the map shows the mix, nearest first (`nearby-vehicles.ts`). **No driver ids**: `id` is a marker id,
  an HMAC of the driver id and the hour keyed with `JWT_SECRET` (`markerId`, 12 characters), so the same car keeps it
  for the hour and the app can glide it between refreshes (6 Oct 2026, SD-3), but it can't be turned back into the
  driver or followed past the hour. Positions snapped to a 0.0005° (~55 m) grid, headings in 15° steps (stored with
  each GPS fix in `driver:alive` as `lat,lng,at,heading`). `TtMap` glides cars that keep their id to the new place and
  heading over ~1.8 s (eased, the shortest turn; `_VehicleGlider`, map rebuilt at most 20 times a second; Google
  markers keyed `car-<id>`); new cars appear, gone ones vanish.
  The passenger app polls it every 15 s while a map shows it (`nearbyVehiclesProvider`, keyed by the pickup rounded
  to ~110 m; the timer stops with the last listener); mock mode places a fixed mix. Home shows every kind; P-10 only
  the vehicles that could take the selected tier (`VehicleKind.servedBy`: bikes + scooters for Bike, autos for Auto
  Priority); P-12 those for the booked tier and any "Book any" additions.
- **Map markers** (`VehicleMarker`) are coloured like the pictures: a white taxi with amber side stripes, a yellow
  auto under a black canopy, a white-and-yellow bike with a yellow helmet, a white truck with a grey box; a thin
  outline keeps the white bodies visible on the light map style.

## 6g. Rentals, outstation and trips booked for later (1 Oct 2026)

`Trip.rideMode` (`LOCAL` default, `RENTAL`, `OUTSTATION`) and `Trip.modeTerms` (what the trip agreed to) for the
**cab tiers** (Mini, Sedan, SUV); `Trip.scheduledAt` + status `SCHEDULED` for trips booked for later; `Trip.searchFrom`
(when the search started) so dispatch widens its radius from the real start, not the booking time. Migration
`20261001210000_ride_modes_scheduled`. Built-in rates in `fares/ride-modes.ts`, no surge; each city can set its own (see 6i).

- **Rental** (a cab by the hour): packages 1 h / 10 km … 12 h / 120 km (`RENTAL_PACKAGES`, `GET /fares/rental-packages`
  with each tier's price). Mini 249 … 2,349, Sedan 289 … 2,699, SUV 379 … 3,499; past the package, extra km ₹12 / 14 /
  18 and extra minutes ₹2 / 2.5 / 3. No drop: the trip's drop is its pickup, and it ends wherever the rider gets off
  (no "near the drop" check). At the end the GPS km (`actualDistanceM`, nothing for km if the path failed) and the
  minutes since start settle `extraKmCharge` / `extraTimeCharge` onto the fare.
- **Outstation** (another town): the drop may be outside the service area (only the pickup must be in it), place
  search with `scope=outstation` drops the service-area restriction. One way: route km (at least 60) × ₹14 / 15 / 19
  + one day's driver allowance (₹300 / 300 / 400), fixed. **Round trip, priced by time (5 Nov 2026, after Red Taxi):**
  both ways' km (`ceil(2 × route)`) × ₹11 / 12 / 16, the **waiting there** (`waitMin` = time away − the drive both
  ways) × ₹90 / 100 / 130 an hour (`waitPerHour`), and the allowance per **24 hours away** (26 h = 2 days, not
  calendar days); the quote's `timeCharge` is allowance + waiting (apps before 0.1.3 show it all as the allowance,
  so their lines still add up). `returnAt` (≤ 7 days) is optional: none, or one before the drive both ways, is
  **straight back** = leaving + 2 × the route's drive minutes (`driveMin`), and the terms carry the `returnAt` it set.
  At the end: km past both ways × the round-trip ₹/km, and coming back more than `LATE_GRACE_MIN` (30) minutes after
  the planned time away (`awayMin`, counted from the start) × the waiting rate (`extraTimeCharge`). Round trips booked
  before this have no `awayMin` and settle km only. Before: 250 km a day included × the round-trip rate + allowance
  per IST calendar day, so a quick same-day trip paid for 250 km. Tolls, parking and state permits are paid by the
  rider on the way. `GET /places/outstation-destinations?lat&lng`: where
  outstation trips from around there went most (last 180 days); empty until there are some (no towns built in).
- **Popular places for new riders (12 Nov 2026):** Home shows up to three place rows; a rider with fewer than three
  recent drops of their own (a new one has none) gets their city's popular places in the rest, with a trending icon
  (`popularPlacesProvider`, `_homePlaces` in P-07), never repeating a place they have; their own trips push these
  out. Public `GET /places/popular?lat&lng` (no Google cost, `GeoService.popularPlaces`): the live **pickup points**
  of the active city the point is in (else the city whose centre is nearest), at the middle of their hexes, nearest
  first, leaving out those under 500 m away (the rider is there), at most 6, each `{id, name, address: <city>, lat,
  lng}`, with `city`. Admins' zones, so no place is built in: a city gets popular places by having pickup points
  (Chennai's 63 from `seed:zones`; Coimbatore's from `prisma/zones/coimbatore.ts`). The app asks again when the
  pickup moves about a kilometre; none until the phone is located, and none on failure.
- **Booked for later** (`scheduledAt`, rentals and outstation only, up to 7 days ahead): the trip waits as
  `SCHEDULED` (not "active"; `GET /trips/upcoming` lists them) and the job `trip.scheduled-dispatch` starts its search
  `scheduledDispatchLeadMin` (30) before the pickup time. A driver who accepts early only has to set off in time
  (`setOffAt`: the "not moving" checks and the not-started cap count from pickup time − ETA − 5 min); arriving early,
  the no-show wait and any waiting charge start at the pickup time. Cancelling a scheduled trip is free and drops
  its job. The start takes the rider's booking lock: while the rider has a trip searching or under way (or is
  booking one), the scheduled trip stays `SCHEDULED` and checks again every minute, so a rider never has two trips
  searching at once.
- Quotes: `POST /fares/quote` with `rideMode` (+ `rentalPackageId`, or `drop`, `roundTrip`, `scheduledAt`,
  `returnAt`) returns the three cab tiers, each with `modeTerms`. Booking takes the same fields. No "Book any" for
  these trips. The driver's offer push says "rental" / "outstation" and the pickup time ("· Tue 6:00 am").
- Long trips: GPS breadcrumbs keep 20,000 points for up to 8 days; the stop / route-change safety checks run on local
  rides only (a rental stops on purpose).

**In the rider app** (`packages/tamiltaxi_data/lib/src/ride_modes.dart` mirrors `ride-modes.ts`; both test the shared
`packages/tamiltaxi_data/test/fixtures/ride_mode_cases.json`, so the apps' mock quotes match the API's):

- Home (P-07) has a "More ways to travel" row of four tiles with the vehicle miniatures: **Rental** (P-34, a stopwatch
  in front of a sedan), **Outstation** (P-35, a suitcase in front of a sedan), **Parcel** (PP-01) and **Packers & Movers** (PH-01). Upcoming bookings show on
  Home and at the top of Activity (P-21, "UPCOMING", cancel for free); scheduled trips never count as the active ride.
- Home layout since 5 Oct 2026 (lighter, like Rapido / Uber): a one-line pickup pill (44 dp, as wide as its text;
  the greeting only during a trip) and a quiet white SOS map button (`SosButton(quiet: true)`; the red SOS stays on
  the trip screens); a 52 dp search (`SearchField(large: true)`, 16 sp semibold); saved places as one-line pills
  (up to three share the row evenly as two-line grey tiles, "Home" over its place, with a square "+"; more scroll sideways as one-line pills; none: "Add home, work and more"; icons in the main coral `coral500` like the search pin, the "Add" text `coral600` for contrast, 14 Nov 2026); the last 3 places as 56 dp `LocationRow`s (bare 20 dp icons in one 24 dp column, 15 /
  13 sp, used by every place list); the "Ride safer" card moved off Home (Account › Safety has it).
- Home sheet stops (5 Oct 2026, like Rapido's): `MapBottomSheet(snap: true)` settles at down (0.34), middle (0.58)
  or up (0.92) when let go, never half way; a short drag springs back, a long one goes to the next stop (240 ms).
  The snap list is cached per size, so parent rebuilds hand the sheet the same list (a new list each build made
  Flutter re-snap mid-drag, why it was off before). While the sheet moves (drag and snap, until 150 ms without a new extent) the map's floating controls (pickup pill, SOS, locate-me) fade and lift a little and can't be tapped, then come back, like Rapido's (`_FadeWhileMoving`, no motion with reduced animations). PP-03 snaps too: the map (drop card), the form or full height (`snapSizes: [_startSize]`; the keyboard's `animateTo` moves don't snap).
- P-34 Rent a cab: pickup, package chips (with the Mini "from" price), When? (Now / Schedule: at least 30 min ahead,
  up to 7 days), then Mini / Sedan / SUV with the package price and the rates past it.
- P-35 Outstation: One way / Round trip, From → To (P-35b: search any town, `scope=outstation`; "Popular from here"
  from `GET /places/outstation-destinations`, nothing built in), leave and return times, cab list; the map fits the
  road to the town. A round trip starts **straight back** (no `returnAt` sent; the tile shows the fare's return time
  with "Straight back · tap to stay longer", "1 h 50 min away" beside Come back); the picker's earliest return is
  leaving + the drive both ways. Notes: the km included, and waiting there at ₹/hour with a late return added at the
  end after 30 min free. Before 0.1.3 the return defaulted to the next day at 6 pm (a 2-day price).
- A local drop beyond the city (Ooty searched on P-08, pinned on P-09, or caught by P-10's Book check) opens "Book
  outstation instead?" (`OutstationOfferSheet`): **Book outstation** opens P-35 with that town as the destination,
  **Change drop** stays on the search. Only when the pickup is inside the service area (else S-08). Places the app
  hasn't checked yet (recents) are looked up with `GET /geo/check` (H3, no Google call) via
  `PlacesRepository.checkServiceArea` (15 Oct 2026). P-08's drop search lists other towns since 14 Nov 2026; before, only recents
  and pins could reach the sheet.
- Booking now goes to P-12 like a ride; booking for later goes to P-36 "You're booked" (what happens next, See my
  trips). Ride screens say "Rental · 4 hrs · 40 km" where a drop would be (`RideFlowState.dropTitle`), and the fare
  breakdown lists package / extra km / extra time or one way / round trip / driver's allowance.

**In the driver app:**

- Request cards (D-15c rental, D-15d outstation booked ahead; the background overlay too, `OverlayOffer` carries
  `rideMode`, `modeTerms`, `scheduledAtMs`): a band says "Rental · 4 hrs · 40 km package" or "Outstation · Round trip
  · 2 days" and, booked ahead, "Pickup Tomorrow, 6:00 AM"; the rate is ₹/hr for a rental and ₹/km on the charged /
  included km for outstation; a rental's drop line is "No fixed drop"; the rail shows a timer / route icon. Best ₹/km
  only compares local rides. The read-out says "New rental, 4 hours" / "New outstation trip to Ooty, round trip.
  Pickup tomorrow at 6:00 AM" (Tamil too).
- D-16 shows the pickup time of a trip booked ahead and the mode next to the fare. No waiting timer at the pickup for
  rentals and outstation (no waiting charge there).
- D-18c Rental in progress: time used of the package (from `Trip.startedAt`, `RideRequest.rideStartedAt`), the
  rates past it, no drop or route on the map; rentals and round trips end with "Swipe to end trip" (no drop check).
- D-19c: the collect screen lists the fare lines (package, extra km, extra time / km and allowance) from the
  completed trip's fare, with the trip's terms (`tripFromJson` adds `Trip.modeTerms` to the quote).

## 6h. Goods to another town and house shifting (1 Oct 2026)

In the apps and admin house shifting is called **Packers & Movers** (2 Oct 2026), the name the industry uses; the
code, API fields and enums keep `shifting`.

Built-in rates are in `fares/goods-modes.ts` (each city can set its own, see 6i), mirrored in `packages/tamiltaxi_data/lib/src/goods_modes.dart`; both test
the shared `packages/tamiltaxi_data/test/fixtures/goods_mode_cases.json`. No surge on either. Goods trucks only
(three-wheeler, mini truck, pickup, truck), never the goods bike.

- **Goods to another town**: `POST /fares/quote` with `kind: PARCEL, rideMode: OUTSTATION` returns the four goods
  trucks, one way: route km (at least 40) × ₹22 / 26 / 30 / 45, the driver drives back empty, no allowance
  (`modeTerms` in the outstation shape, `allowancePerDay: 0`). Booking takes the same fields, now or later
  (`scheduledAt`, up to 7 days); only the pickup has to be in the service area. No round trips.
- **House shifting**: `POST /fares/shifting-quote` (`pickup`, `drop`, `shifting`, optional `vehicleKind`, `at` = slot
  start, default tomorrow 9 am IST) → `lines`, `vehicleKind`, `vehicles` (every goods truck's total, the suggested one
  marked) and `days` (the next 7 days' totals, weekends flagged). `shifting`: `homeSize` (`FEW_ITEMS`, `ONE_RK`,
  `ONE_BHK`, `TWO_BHK`, `THREE_BHK`), `between` (to another town), floors and lifts at both ends, `packing`
  (`NONE` / `BASIC` / `FULL`), `dismantlePieces` (≤ 10), `unpack`, `extraHelpers` (≤ 4) and, to book, `items`
  (typed by the rider, no catalogue: name ≤ 60, qty 1–50, note ≤ 120, up to 60 items).
  - Lines: the vehicle (in town: the goods fare on the route at the city's rates, multiplier 1, no waiting charge;
    to another town: by the km as above) + helpers (included by size: 1 / 2 / 2 / 3 / 4, ₹450 each in town, ₹700 to
    another town, plus extras) + stairs (₹150 per floor above the ground at each end without a lift) + packing (basic
    199 / 399 / 699 / 999 / 1,499, full 399 / 799 / 1,299 / 1,899 / 2,699) + taking apart (₹199 a piece) + unpacking
    (149 / 299 / 499 / 699 / 999); Saturday and Sunday (IST) add 10 %. Suggested vehicle by size: three-wheeler,
    mini truck, pickup, truck, truck.
  - Booking: `POST /trips` with `kind: PARCEL`, a goods truck, `scheduledAt` (required, at least an hour ahead, up to
    7 days) and `shifting` with its items. The trip waits `SCHEDULED` (parcels may now be `SCHEDULED` too) and is
    stored with `Trip.shifting` = the details + `lines` (migration `20261001230000_house_shifting`); `rideMode` is
    `OUTSTATION` when `between`, else `LOCAL`. The fare JSON is the vehicle's quote with the shift's `total`. The
    driver's offer push says "Packers & Movers" / "outstation delivery".
- Admin: the trip page shows a Packers & Movers card (home size, floors and lifts, extras, the items as typed, the
  lines) and the mode and booked-for time in the header.

**In the rider app:**

- **Booking flow (3 Oct 2026, measured against Rapido: ~6 taps, ours was ~11):** PP-01 → "Where should it go?" →
  place search → PP-03 drop / receiver → **PP-06** choose vehicle and Book. PP-02 (pickup, sender) and PP-04
  (category, weight, photo) are optional editors that return where they were opened from; no "Step x of 3".
- PP-01 Parcel home (light like Home since 5 Oct 2026: white page, "Send a parcel" 18 sp with a "What can't I
  send?" link to PP-05 in the same row, a compact 44 dp `TtSegmented(compact: true)`, the pickup / drop card on grey
  without "Pickup from" / "Deliver to" captions, goods vehicles three to a row as grey miniature tiles with the load
  under the name, **Packers & Movers** as one grey row, recent parcels as plain `TripHistoryRow`s with dividers; was a
  22 sp title and subtitle, a dark Packers banner, outlined 2-column vehicle cards, a pink prohibited-items strip and
  outlined recent cards): an "In town / To another town" switch (another town: goods trucks only, no goods bike; the
  drop search drops the service-area limit) and a **Packers & Movers** row. The pickup row shows the sender (the rider
  unless PP-02 says otherwise). **Switch** (⇅, in town only) swaps pickup and drop and the sender and receiver
  (`ParcelFlowController.swapStops`); with no drop yet it first asks where the parcel comes from. The vehicle tiles
  are shortcuts: they pre-select the vehicle and open the drop. With no drop yet, the drop row opens the place
  search first and then PP-03 (`openParcelDrop`); PP-03 never starts on a drop the sender didn't pick. That search
  offers **Set on map**: PP-03 opens (`Routes.parcelDropOnMap`) with the sheet pulled down and a new pin on the
  pickup, reverse geocoded at once, to be moved to the drop.
- PP-02 / PP-03 open on a map with a fixed pin (`ParcelPinMap`): moving the map moves the point, reverse
  geocoded when it rests ("Finding the address…" on the pin); a place picked with Change glides the camera there.
  PP-02: a 180 dp map that folds away while the keyboard is up, the form under it. PP-03: the form is a movable
  sheet over the map (`MapBottomSheet`: ~220 dp of map at rest, down to the location card for more map, all the
  way up while the keyboard is up). The map is as tall as the most the sheet ever shows and slides half as far as
  the sheet, so the pin (the map's middle) stays in the middle of the map that shows and pin and map move as one:
  dragging the sheet never changes the chosen point. Once the sheet rests, `ParcelPinMap.visibleHeight` pads the
  Google map equally above and below (the camera centre doesn't move) so its logo sits just above the sheet.
- PP-03: "I'm receiving it myself" (the receiver is the sender: a Receiver card with their name and number, no
  fields; the OTP stays in the app) and "Save this address" as Home / Work / Shop (Shop is an "other" saved place).
- PP-06: the goods bike is the default (live). "What are you sending?" (optional) opens PP-04; until it is saved
  (`detailsSet`) the parcel goes as Other · Under 5 kg. No prohibited-items checkbox: "By booking, you confirm no
  prohibited items · See list" sits above Book (PP-01 also links the list). Each goods vehicle shows its ETA and "Up to N kg"
  (no bed lengths); to another town each shows ₹/km and the
  km charged, with When? (now / schedule); a scheduled delivery goes to P-36 and Activity › Upcoming.
- Packers & Movers, three steps and a review (`lib/features/shifting/`, `state/shifting_flow.dart`):
  - PH-01 Moving (redesigned 18 Oct 2026 after riders found it hard to use; like Porter's first step): in town / to
    another town, then one From → To card (`MoveRouteCard`): each home (tap to change it) with **Ground floor · Lift
    · No lift** chips; Lift and No lift open a "Which floor?" sheet (1st–20th, PH-01b), and the floor shows under the
    chips ("2nd floor · ₹300 for the stairs", Change). The new home's chips show once it is chosen. No price on this
    step: a full-width Next (enabled once both homes are known). Replaced the two sideways floor strips (G … 30),
    the Lift | Stairs switch and the home-size tiles.
  - PH-02 Home size and items: **How big is the home?** first (`HomeSizeList`: one row per size with the vehicle and
    helpers that come, "Pickup truck · 2 helpers", and its picture); the price bar starts here with that team. Then
    the items, no catalogue: one field takes a line as typed ("2 chairs", "Fridge - single door"; `parseItemList`),
    the + button or the keyboard's Done adds it; "Paste a list" adds many; tap an item to edit or remove it. Up to 60.
    "Pickup" is written "Pickup truck" in sentences and price lines (`VehicleKindUi.textLabel`) so it can't be read
    as the pickup place.
  - PH-03 Day & extras (cleaned up 18 Oct 2026: nothing scrolls sideways): **When?** the next 7 days in one row
    (Today, then weekdays; weekends marked "+10%"; a day with no slot left is faded), two-hour slots (at least an
    hour ahead) and the choice in words ("Tue 20 Oct · the movers reach between 9–11 AM"); **Vehicle** and
    **Packing** as choice lists like PH-02's (`ShiftingCard`, `ShiftingChoiceRow`: radio, name, line under it,
    picture, price; "Suggested" in green); **Extras**: take apart and put back (pieces), unpacking, extra helpers.
    The price bar shows the team ("Pickup truck · 2 helpers") and opens the lines.
  - PH-04 Review: when, from → to with floors, vehicle and team, the items as typed, the price lines; each part has
    Change (the routes are nested, so Change goes back with the earlier steps in place). Book → P-36 (PH-05).

**Who gets a shift** (2 Oct 2026): only movers. A goods-truck driver (three-wheeler, mini truck, pickup, truck)
switches on **Packers & Movers** in Account › Services and sets **Helpers you bring** (0–8, 2 to start). Stored in
`Driver.bookingPrefs` as `shifting` / `helpers` (`PUT /drivers/me/services/shifting`; a driver of any other vehicle
gets 400); a paused Packers & Movers gets no shifts. Dispatch offers a shift only to drivers who switched it on and bring at least its
`lines.helperCount` (`takesShift`, `shiftHelpersOf` in `drivers/booking-prefs.ts`); a driver with no saved
preferences never gets one. Their other filters (pickup distance, trip length, Go To / Stay In) still apply. Admin
shows it on the driver page (Vehicle & payout › Packers & Movers). Ordinary parcels are unchanged.

**In the driver app:** a shift's request card (D-20c; the overlay carries `shifting` with its lines) has a band
"Packers & Movers · 1 BHK · 2 helpers" with the slot ("Pickup Tomorrow, 9–11 AM"), tags for the item count and
packing, and the floor and lift at each stop; no ₹/km. The read-out says "New packers and movers job, 1 BHK,
bring 2 helpers". D-21c shows the floor at this end, the home and team, and "See 5 items" (the typed list, extras, both
floors); no waiting timer. D-22c lists the shift's price lines. Goods to another town get the outstation band and
₹/km on the charged km.

## 6i. Prices per city (2 Oct 2026)

Every service's price can be set per city in admin › Cities › a city:

- **Fares** tab (existing): per vehicle `base`, `perKm`, `perMin`, `minFare`, waiting ₹/min (`CityFareRule`): every
  ride tier and goods vehicle in town, and the vehicle line of an in-town house shift.
- **Rentals & more** tab: four sections, each Save (the whole section) or Reset (back to the built-in rates), with a
  worked example under it:
  - Rentals: each package's price for Mini / Sedan / SUV (a longer package can't cost less) and ₹/km, ₹/min past it.
  - Outstation (cabs): per tier one way ₹/km, round trip ₹/km, waiting ₹/hour (`waitPerHour`), driver allowance ₹/24 h,
    one-way minimum km. Rows saved before 5 Nov 2026 (with `roundTripKmPerDay`) keep their rates and get the
    built-in waiting rate.
  - Goods to another town: per goods truck ₹/km and minimum km.
  - House shifting: per home size the suggested vehicle, helpers included, basic / full packing and unpacking; helper
    rate in town / to another town, stairs per floor, taking apart per piece, weekend %.

Stored in `CityModePricing` (one row per city; a JSON column per section, null = built-in; migration
`20261002100000_city_mode_pricing`). `fares/pricing.ts` checks a section whole (every tier / vehicle / size, ranges,
whole rupees) and `effectivePricing` puts a city's sections over `DEFAULT_PRICING`; `GeoService` caches them with the
city (30 s, cleared on every admin change). Quotes, bookings and the shifting quote use the pickup's city.
Endpoints: `GET /admin/cities/:id/pricing` (each section with `isDefault`, plus the packages),
`PUT /admin/cities/:id/pricing/:section` (`rental`, `outstation`, `goodsOutstation`, `shifting`; 400 with what's wrong),
`DELETE …/:section` (reset); public `GET /fares/rates?lat&lng` (the city's `pricing` and the packages; built-in without a
point) and `GET /fares/rental-packages?lat&lng`.

The apps read `GET /fares/rates` for the prices they show before quoting (`ModePricing` in
`packages/tamiltaxi_data/lib/src/pricing.dart`, the rider app's `modePricingProvider` keyed on a ~2 km grid): P-07
"from ₹…", P-34 package chips, PH-01 … PH-04 helpers, packing, extras, stairs and weekend %. Mock mode and any failure
use the built-in rates; a booked price is always the server's.

## 6j. Splash and Home banners (15 Oct 2026)

Rapido-style pictures in the **passenger app only** (marketing is for riders; the driver app has none), managed in
Admin › Engage › **In-app** (`/engage/in-app`, with the announcements).

- **Model:** `Promo` (migration `promos`): `placement` SPLASH | BANNER, `title` (read by screen readers), the picture
  itself (`image` bytes + `imageType`), `linkUrl` (banners, https only), `sortOrder` (banners), `isActive`, `startsAt`,
  `endsAt`. Pictures live in Postgres, not S3: a handful of ≤ 2 MB files, backed up with the database, and the
  instance role may only write `kyc/*`.
- **API** (`modules/promos`): public `GET /v1/promos` → `{splash, banners}`: the newest live splash (else the soonest
  one starting within 3 days, so phones download it before a festival's first launch) and the live banners by
  `sortOrder`, then newest. `GET /v1/promos/:id/image` serves the picture with `Cache-Control: public, max-age=31536000,
  immutable` and `nosniff` (a picture never changes: a new one is a new promo). Admin (audited): `GET/POST
  /v1/admin/promos` (POST is multipart: the fields + `image`), `PATCH /v1/admin/promos/:id {isActive?, sortOrder?}`,
  `DELETE /v1/admin/promos/:id`. The upload's type is read from its first bytes (JPEG / PNG / WebP), never trusted from
  the request; a splash keeps no link and no order.
- **Admin:** the page lists splashes (tall thumbnails) and banners (wide, with an inline Order field), each with its
  status (Live, Scheduled, Hidden, Ended), a show / hide switch and Delete. Each section's title carries the size
  to make (`PLACEMENT_SIZE` in `lib/promos.ts`): splash 1080 × 2400 px (9 : 20, phones crop the edges), banner
  1200 × 600 px (2 : 1, shown whole; words kept away from the top-right corner, where the app's × sits). "New picture"
  says "Make it …", previews the file (a banner with the × marked where the app puts it) and reads the file's real
  size (12 Nov 2026, `pictureSizeCheck`): "the right size", or a warning that another shape gets its top and bottom
  (or sides) cut off, or that a smaller picture may look blurry. It never blocks the upload. Pictures reach the
  browser through `/promo-images/<id>`; uploads go through a Server Action (`serverActions.bodySizeLimit` 3 MB).
- **Passenger app:** `promosProvider` (tamiltaxi_data). P-01 shows the splash picture when one is live and already
  on the phone (`SplashPromo`, app support directory + SharedPreferences): it fades in over the logo intro, stays 2 s,
  then the app routes on. Each start fetches `GET /promos` and downloads a new splash for the next start (a withdrawn
  one is deleted), so a new splash shows from the second launch. Home (P-07) shows the banners under "More ways to
  travel" (`HomeBanners`): a row the rider swipes, page dots, × hides one until the app restarts (kept in
  memory only, so it is back on the next start), a tap opens the link in the browser. **Peek (12 Nov 2026):** with
  two or more, each banner is 90% of the row's width (`viewportFraction` 0.9, `padEnds: false`, 8 dp apart) and stays
  2 : 1, so the row is about 10% shorter and the start of the next banner shows at the right edge (the last one ends
  at the right edge, the one before peeking in at the left); a single banner keeps the full width. The × is a 20 dp
  circle at 35% black, 6 dp from the corner, with the full-size tap area kept. Mock mode and the Design gallery show none.
- **Our own banners (11 Dec 2026):** made as HTML in `docs/design/assets/banners/` (one page per banner, shared
  `banner.css`) and rendered to 1200 × 600 JPGs by its `render.sh`, then uploaded in the admin: "Earn in your free time"
  (order 0, the driver app on Google Play) and "Help build Tamil Taxi" (order 1, `https://tamiltaxi.co.in/contributors/`).
  The two earlier banners are hidden, not deleted.

## 6k. Automations: reminders and campaigns (15 Oct 2026)

Rider pushes like Ola's "Siva, Ooty?" and festival offers, on the `suggestions` channel. API module
`src/modules/automations`; admin Engage › Automations and Campaigns (`/engage/automations`, `/engage/campaigns`); app
taps in 7c.

- **Didn't-book reminder:** `POST /fares/quote` by a passenger (ride, local or outstation, with a drop) schedules job
  `reminder.search` (id = the rider: a newer quote replaces it) `searchReminderDelayMin` (10) minutes later, with the
  quote's pickup and drop. It sends "<First name>, <drop>?" ("Still going to <drop>?" without a name, "Still planning
  your trip?" without a place name or for "Pinned location"): outstation "Drivers are available. Confirm now to get an
  outstation cab right at your doorstep.", local "Drivers are nearby. Book now and get there on time." Skipped when
  the rider created any trip since the quote or has one going.
- **Usual-trip reminder (morning routines):** job `reminder.routine-scan` every 5 min (scheduled at boot if missing,
  reschedules itself first). Completed local rides of the last 28 days to the same drop (H3 res 9) at about the same
  IST time (±20 min, weekdays or weekends like today) on ≥ `routineMinTrips` (3) days, the latest within 14 days, make a
  usual trip; it is reminded once its median time is within `routineLeadMin` (15) minutes: "Going to <drop>? Your
  usual 9:00 am ride is a tap away. Book a Bike now." with the usual pickup and vehicle. Skipped with a trip going or
  one booked in the last hour.
- **Only bookable trips (9 Nov 2026):** fares are quoted anywhere, so both reminders check the booking's own rule when
  they are due (`GeoService.locate`): the pickup inside a service area and in no zone stopping pickups, a local drop
  where drops are allowed (outstation goes to other towns). A search from Ooty (no service) gets no reminder.
- **Messages, one at random (9 Nov 2026):** admins write several wordings per reminder in `ReminderMessage` (kind
  SEARCH_LOCAL | SEARCH_OUTSTATION | ROUTINE, title ≤ 65, body ≤ 180, isActive; migration
  `20261109140000_reminder_messages`, seeded with the three texts above). Words in braces are filled per rider:
  `{name}` (first name), `{drop}`, and for the usual trip `{time}` and `{vehicle}` ("an Auto"); any other word is a 400.
  Each send picks one of the kind's active messages at random among those it can fill (a `{name}` one is skipped for a
  rider without a name, a `{drop}` one for a pinned location); none fitting → the built-in text above.
  `Reminder.messageId` records which went out, so each message shows its 30 days' sent and booked-within-an-hour
  counts. Admin (`engage` area, audited): `GET /admin/reminder-messages`, `POST`, `PATCH /:id {title?, body?,
  isActive?}`, `DELETE /:id` (sent reminders keep their text). `src/modules/automations/reminder-messages.ts` holds
  the pure fill / pick rules.
- **Limits for both:** none from `reminderQuietStartHour` (22) to `reminderQuietEndHour` (8) IST (a due one is
  dropped), at most `reminderDailyCap` (2) per rider a day, one per place a day (search: 24 h), never to blocked or
  deleted accounts. Each push sent is a `Reminder` row (userId, kind SEARCH | ROUTINE, title, body, place = H3 cell).
- **Campaigns:** `Campaign` (title ≤ 65, body ≤ 180, target HOME | OUTSTATION | RENTAL | PARCEL, sendAt, status
  SCHEDULED | SENT | CANCELLED). `GET /admin/campaigns`, `POST /admin/campaigns` (no `sendAt` or within a minute →
  sent at once; later → job `campaign.send`; past → 400), `POST /admin/campaigns/:id/cancel` (409 once sent),
  `DELETE /admin/campaigns/:id`. Sent to topic `passengers` (marked SENT before the push, so it never goes twice).
  Admin presets only fill the form ("Native poga plan ah?", weekend getaway, airport run, day out).
- **Admin stats:** `GET /admin/automations` → sent and "booked within an hour" per kind over 7 days, and the newest 50
  reminders. Settings keys above are edited on Engage › Automations (not in Settings).
- **Migration:** `20261015200000_automations`. Gaps: no in-app opt-out (SD-18), campaigns not per city (SD-19).

## 6l. WhatsApp welcome messages (9 Nov – 3 Dec 2026, removed)

From 9 Nov to 3 Dec 2026 a WATX WhatsApp template could go out once per account when a rider signed up, someone
registered as a driver or a driver was approved (Engage › Automations, "WhatsApp welcomes"). Removed on 3 Dec 2026
with WATX itself, once login codes moved to SMS: no `modules/whatsapp`, no `WelcomeMessage` table or `WelcomeTrigger`
enum (migration `20261203120000_remove_welcome_messages`, which also deletes the six `welcome*` settings), no
`/admin/welcome-messages` routes, no `WATX_API_KEY`. The domain events they listened to (`rider.signed-up`,
`driver.registered`, `driver.approved`, `src/core/events/domain-events.ts`) are still emitted, ready for the next
listener.

## 6e. Website (apps/web)

- **What:** the public site for `tamiltaxi.co.in` (the domain the apps already use for trip share links). Pages: `/`,
  `/contributors/`, `/links/`, `/privacy/`, `/terms/`, `/delete-account/`, plus `sitemap.xml` and `robots.txt`. No API calls, no cookies, no
  analytics, no web booking (rides are booked in the apps). Only the text size choice is kept, in `localStorage`.
- **Home page (31 Oct 2026, after uber.com/in and cumta.tn.gov.in):** a top bar with the city and a text size
  control (A / A+ / A++ scales the root font size, `TextSize` + `textSizeScript` in `<head>` so there is no jump), a
  white sticky header with the logo and a phone menu (`MobileMenu`), then: hero (app screenshot and the welcome
  pictures), facts, "Explore" service cards (`#ride`) with the vehicle art in `public/vehicles/`, How to ride (crops of
  the design frames), Deliver (`#deliver`), Safety and Pink Taxi (`#safety`), **The Government's vision** (`#vision`),
  Drive (`#drive`) with every vehicle type, Why it's free (`#free`), FAQ (`#faq`, `src/lib/faq.ts`), Get the app
  (`#download`) and a dark footer. JSON-LD (Organization, WebSite, FAQPage) is in the page, escaped as the Next.js
  guide says. Fonts: Poppins 600 only, Inter, and Anek Tamil 700 (Tamil subset, not preloaded) for the quote.
- **Contributors (10 Dec 2026):** `/contributors/` has a hero with "Apply to contribute", a photo card per
  contributor (`src/lib/contributors.ts`) plus a "This could be you" card, the roles in three groups (Build, Design and
  test, Grow) and How to join. Every "Apply" link opens the Google Form in `site.contributeForm` ("Contribute to Tamil
  Taxi": name, email, city, optional WhatsApp, roles, experience, hours a week, skills, GitHub, portfolio, why, and
  consent to be listed); its role choices match the page's. The home hero has three tiles (Rider app and Driver app,
  each with its icon, open the Google Play listing; Contribute opens /contributors/), in a row from 640 px and stacked
  below it, and the home page has a Contribute band (`#contribute`, under Why it's free), the top bar a Contribute link on every
  page, and the footer's About column a Contributors link. The hero and footer no longer show a city badge; the top bar
  still names the city.
  **Adding someone:** only after they answered "Yes, show my name, role and photo"; save a square photo (about 256 px,
  e.g. `https://github.com/<user>.png?size=256`) in `public/contributors/` and add a row. Photos are kept on the site,
  not loaded from GitHub, so the site still calls no third party; without a photo the card shows initials. A test
  checks every photo exists and is square.
- **Links (11 Dec 2026):** `/links/` is the link-in-bio page for Instagram (`https://tamiltaxi.co.in/links/`): the
  logo, the slogan மக்களின் · மக்களால் · மக்களுக்காக, one line on the app, then five tiles: Book a ride and Drive with
  us (each app's Google Play listing, white tiles like the home hero's), Visit our website (`/`), Contribute
  (`/contributors/`) and Chat on WhatsApp (`site.whatsapp`, `wa.me/917810002624`, with WhatsApp's own glyph, white on
  #25D366, path from Simple Icons, CC0). It is shown without the site header and footer: the layout wraps
  them in `SiteChrome`, which leaves them out on the paths in `standalonePages` (`src/lib/site.ts`). Without the
  footer the page shows `site.independence` itself; a test checks that for every standalone page.
- **Government's vision band:** `src/lib/vision.ts` quotes the TVK 2026 manifesto's "Tamil Taxi app" promise (Drivers'
  welfare, item 3, page 30) in Tamil and English with its source, then "Tamil Taxi is ready to deliver it". Tamil
  Taxi is independent: `site.independence` ("not run by or endorsed by the Government of Tamil Nadu") is shown in the
  band, the footer and the FAQ, and a test keeps it there. **Photo:** `vision.photo` is null until the owner supplies
  an official photo of the Chief Minister that we have the right to use: put it in `public/government/` (portrait,
  about 4:5) and set `{ src, width, height }`; a test checks the size. Never use a picture with the State emblem, an
  AI likeness, or a photo carrying someone else's watermark.
- **Stack:** Next.js 16 App Router with `output: 'export'`, so `npm run build -w @tamiltaxi/web` writes plain files to
  `apps/web/out/`. `trailingSlash: true` (`/privacy` → `out/privacy/index.html`) so static hosts need no rewrites;
  `images.unoptimized` (the default loader needs a server). Tailwind v4 with the `TtColors` palette in
  `src/app/globals.css`, Poppins + Inter via `next/font`, lucide icons. Light only.
- **Content:** links and names in `src/lib/site.ts`; privacy policy, terms and deletion lists in `src/lib/legal.ts`.
  Every privacy claim must match the code (checked against `schema.prisma`, the Android manifests and
  `dispatch.service.ts` on 30 Sep 2026). Screenshots in `public/screens/` are design frames P-10, P-16, D-15 and D-23b
  resized to 560 px WebP with sharp; app icons in `public/brand/` come from `packages/tamiltaxi_ui/assets/brand`;
  `public/vehicles/` and `public/pictures/` are copies from `docs/design/assets/` (a test checks every picture the home
  page names exists).
  Logo (31 Oct 2026): the "Clean White" logo the apps use, `public/brand/logo.png` (the master
  `docs/design/assets/logo/tamil-taxi.png` at 250 × 240, 256 colours) through `Logo`. It is made for white, so the
  header is white and the dark footer shows it on a white tile. The app icons in `public/brand/` and the favicon
  (`src/app/icon.png`, `favicon.ico` 16/32/48) are the new launcher icons from `packages/tamiltaxi_ui/assets/brand/`.
  `public/og-image.png` (1200 × 630) shows the logo, the hero headline and the rider and driver screens. The admin
  still has the old one-line wordmark and kolam favicon.
- **Google Play:** the Play Console needs the privacy policy URL (`https://tamiltaxi.co.in/privacy/`) and an account
  deletion URL (`https://tamiltaxi.co.in/delete-account/`) for both apps. Both apps are live on Google Play (3 Nov 2026), so
  `site.onPlayStore` is `true`: the download buttons are Google's official "Get it on Google Play" badge
  (`public/badges/google-play.png`: the English PNG from play.google.com/intl/en_us/badges, transparent margin
  trimmed, art unchanged; 48 px high) and link to `com.tamiltaxi.passenger` / `com.tamiltaxi.driver` (a test checks
  these match each app's `applicationId`). The rider badge is in the hero, the driver badge in Drive, both in Get the
  app and in the footer ("For riders" / "For drivers"); the footer carries Google's trademark line, as the badge
  guidelines ask.
  Every Play Console answer, the store graphics and the pre-upload checklist are in
  [docs/play-store/](../play-store/README.md) (16 Oct 2026).
- **Hosting:** already hosted separately by the owner; repository pushes trigger automatic deployment.
  EC2 staging serves only the API and admin.

## 7. Maps and location

| Need | Service | Called from | When |
|---|---|---|---|
| Show the map | Maps SDK for Android (free) | apps | always, when key set |
| Admin maps | Maps JavaScript API (Dynamic Maps, billed per map load) | admin panel browser (`NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY`) | each page with a map; search goes through the API, not the client Places library |
| City boundary | Geocoding API (forward, `components=country:IN`, the result typed `locality`) → `City.placeId`; drawn by the Maps JavaScript API's boundaries layer (data-driven styling, no extra SKU) | API (`GoogleMapsClient.localityPlaceId`) | once per city: when it is made or renamed, and at start-up for cities without one |
| Search places | Places Autocomplete (New) + Place Details. **Drop searches** (the pickup sent as `lat` / `lng`: P-08's drop field, P-35b) and `scope=outstation` have no restriction and lean 50 km around the pickup (`locationBias`), so other towns are listed (Ooty from Coimbatore) and P-08 offers outstation for them, like Rapido (14 Nov 2026; before, P-08 listed only its city, so typing a town never reached the offer). **Searches without the pickup** (P-08's pickup field, place pickers, the admin map): `locationRestriction.rectangle` = **one city's** service cells + ~1 km (`GeoService.serviceBounds(near)`, cached per city with the 30 s city cache; while no city has cells there is no restriction), so nothing outside it is suggested. The city: the one around the caller's last map pin (`rider:lastpin`), else the city whose centre is nearest; every city's cells only when neither is known. One rectangle around all cities would take in the towns between them (Coimbatore + Chennai: most of Tamil Nadu), 10 Nov 2026. `/places/details` also returns `isInServiceArea`, which the app caches like the reverse geocode's answer. P-08 sends the pickup as `lat` / `lng` → Google `origin` → each suggestion's `distanceMeters` → `distanceKm` ("8.7 km" on the row; null without it). Same SKU | API (`/places/autocomplete?q&session[&lat&lng]`, `/places/details`) and app | per search session (session token); from the first letter, 1 s after the last key (`kPlaceSearchDebounce` in tamiltaxi_data, every place search in both apps; 14 Nov 2026, was 4 letters and 0.35 s) |
| Pin → address | Geocoding API with `extra_computations=ADDRESS_DESCRIPTORS` (same Geocoding SKU): `address_descriptor.landmarks[]` (`display_name.text`, `spatial_relationship`, `straight_line_distance_meters`) → `landmark` = the nearest within 300 m as "Near / Opposite / Beside / Behind / Inside / Around the corner from X" (`DOWN_THE_ROAD` and unknown → Near; `areas[]` unused) | API (`/places/reverse` → `place.landmark`, nullable) and app | when the pin stops moving; cached (landmark included) on an ~11 m grid, `maps:rg3:*` 30 d (rg3: plus-code addresses skipped or trimmed) |
| Route line / distance | Routes API: fare routes ask for alternatives (`computeAlternativeRoutes`, field `routes.routeLabels`) and keep the **shortest** by `distanceMeters`, so the map, the cache and `Trip.routePolyline` show the route that is charged | API (`/maps/route`, fares) and app | once per trip leg; cached on a ~11 m grid |
| Live tracking | Driver GPS over Socket.IO | driver app → API → passenger | every few seconds, **no Google calls** |
| Live car on the rider's map | `VehicleGlide` (`tamiltaxi_data/lib/src/simulation/vehicle_glide.dart`, SD-1) | passenger app | each fix: glides along the leg's road line between fixes, coasts briefly at the last speed, turns smoothly; no calls |

**Google billing (India list, per 1,000; free monthly calls in brackets):** Routes Essentials $1.50 (70k), Routes Pro
$3 (35k); Route Matrix bills **per element** at the same tiers. Pro is triggered by `vehicleStopover` / `sideOfRoad` /
`heading` and by `TRAFFIC_AWARE`; Enterprise by `TWO_WHEELER`, tolls or traffic on polylines (none used). What Tamil Taxi sends:

| Call | Fields / options | SKU |
|---|---|---|
| Fare route (`/fares/quote`, booking, `/maps/route`) | `vehicleStopover`, `TRAFFIC_AWARE`, `computeAlternativeRoutes` (shortest kept), mask `routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline,routes.routeLabels` | Routes Pro (alternatives and traffic add nothing: Pro already) |
| Travel-minutes refresh (`maps:tt` older than 15 min, route still cached) | same request | Routes Pro, at most once per pair per 15 min |
| Single ETA (offer card, trip ETA) | no stopover, `TRAFFIC_UNAWARE`, mask `routes.distanceMeters,routes.duration` | Routes Essentials |
| Driver ETAs (P-10 vehicle list, dispatch ranking) | `computeRouteMatrix`, `TRAFFIC_UNAWARE`, DRIVE, mask `originIndex,destinationIndex,duration,distanceMeters,condition` | Route Matrix Essentials, per missing cell |
| Reverse geocode | `language=en&extra_computations=ADDRESS_DESCRIPTORS` | Geocoding (address descriptors are not a separate SKU on the SKU page) |
| Autocomplete / Place Details | `locationRestriction`, `origin`; details mask `id,formattedAddress,location` | Autocomplete session + Place Details Essentials |

**Cost rules (do not break):**
1. Never call Directions/Routes on a timer during a trip; ETA comes from the driver's GPS progress along the stored polyline.
2. Use autocomplete session tokens; end each session with one Place Details call.
3. Request only the fields needed (FieldMask) to stay on Essentials SKUs.
4. Cache geocodes and routes in Redis (API) and in memory (apps).
5. At scale (~1,000 rides/day), move to Google Mobility Services (per-trip pricing) or self-hosted OSRM/Valhalla.

Fallbacks: no key or offline → CARTO tiles (flutter_map), curved routes and haversine distances. The live apps never call the public OSRM demo server; mock mode may use it.

Three keys (details and restrictions in `docs/GOOGLE_MAPS_SETUP.md`): key 1 map SDK (Android-restricted), key 2
server (IP-restricted), key 3 app web services (API-restricted only; the apps' `dart:io` calls can't send Android
signature headers, so remove key 3 once the apps call the backend). Debug SHA-1 on the dev machine:
`B5:C9:F1:A3:D4:2E:20:F7:24:2A:F7:94:54:CC:26:36:3B:4D:52:99`.

App-side implementation: `packages/tamiltaxi_data/lib/src/maps/` (config, HTTP helper, Places client, polyline codec),
`RoadRouter` (live: API route → curved line; mock: OSRM → curved line), `packages/tamiltaxi_ui/lib/src/widgets/tt_map_google.dart` (GoogleMap engine,
markers rendered to bitmaps). **Map style: Google's own (13 Nov 2026, both apps), as Namma Yatri's:** no custom
style, so the main roads are blue-grey `#C2D3E6`, side streets white, land `#F7F6F6`, water `#90DAEE`, parks
`#D3F8E2`, national highways with yellow number shields, and Google's place icons (shops included). Was "Tamil Taxi
warm" (12 Nov 2026: sand land, coral highways, shops hidden). `TtColors.mapLand` / `mapRoad` / `mapHighway` /
`mapWater` / `mapPark` match it (the design board's swatches). The admin keeps
its own style. `TtMap` takes a `TtMapController` and reports
`TtCamera`. Place Details asks for Essentials fields only (`id,formattedAddress,location`); the app keeps the
suggestion's name.

---

## 7a0. Driver demand map (hex + nested hex)

- **API:** public `GET /v1/demand/hotspots` (`DriverMapService`, Redis-cached 60 s, key `drivermap:v5`): up to 30 res-7
  hexes (≈5 km²) ranked by live demand (distinct riders in the demand window ×3) + bookings in the last hour (×2) +
  the usual pickups at this IST hour ±1 over the last 4 weeks (weekly average). Level: `high` (surging, or ≥ 60 % of the
  busiest), `busy` (≥ 30 % or live busy), `some`. Each hotspot carries its outline and its busy res-8 children
  (`nested`, score 0–1 within the hotspot) like H3's hex-in-hex grid; plus `serviceArea` = each city's service cells
  merged into outer rings (`cellsToMultiPolygon`). No rider counts are exposed. Each hotspot also has a `name`: the
  commonest locality among its last 4 weeks of pickups (≤ 3,000 recent trips read; `areaName()` takes the part of the
  stored address before the city / state / PIN, e.g. "Gandhipuram"). No Google calls.
- **Driver app:** `demandMapProvider` (refresh every 2 min while Home shows it, live mode only) → `demand_layer.dart`:
  service-area edge at zoom ≤ 12.8, demand hexes from 10.5 (coral high / amber busy / yellow some), nested hexes from
  13.2 shaded by their share, "High demand" (· surge) labels on the top 4. Hidden during a job. Home's bottom panel (online or offline, no job, GPS OK) leads with the
  **nearest busy area** (`nearestHotspot()`: nearest `high`, else nearest `busy`; `NearestDemandChip`): "HIGH DEMAND
  · 1.2x", the area name, and a directions button with the distance that opens Google Maps ("You're here" within
  1.2 km of its centre).
- **One city per driver (4 Nov 2026):** the route is public, but when the request carries a driver's Bearer token the
  answer is cut to that driver's home city (`Driver.cityId`, picked at sign-up on D-06 since 10 Nov 2026, else set when they first go online inside a city, or by an
  admin; `driverCity()`): its hotspots (`cityOf()`: the city holding most of the hex, whatever its resolution), its
  zones and its service-area outline. `?cityId=` overrides it; no token or no home city yet = every city. The cache
  holds every city once (`DriverMapData`), `forCity()` filters per request.
- **Admin zones on the map (4 Nov 2026):** `/demand/hotspots` also returns `zones`: each active city's zones live now
  (`isZoneLive`), largest first, with `kind`, `multiplier` and `vehicleKinds` (surge), `blocksPickups` /
  `blocksDrops` (no service), `meetingPoint` (pickup point), `startMinute` / `endMinute`, `days`, `endsAt`, a label
  `centre` (the cell centre nearest the zone's middle) and `outline` (one ring per piece; `mapZone()`). The app
  (`MapZone` in `tamiltaxi_data`) outlines them on top of the demand hexes along their hexagon edges, a thin 1 px
  line in their kind's colour with a light fill: surge violet, busy zone coral (the demand hexes' colour), no service
  red, pickup point blue; a surge for other vehicles only is left out (`zonesFor`). (0.1.3 had been given smooth,
  rounded outlines; the owner kept the hexagon edges, thinner.) Labels share the demand labels' placement (no
  overlaps, at most 5, surges first), from zoom 11.5: below 13.5 short ones, the name only ("Airport",
  "1.3x · Gandhipuram"), from street level the full "Surge 1.3x · Gandhipuram", "No pickups · Ukkadam bus stand",
  "Pickup point · Coimbatore Junction". A zone's label sits on its top edge, and so does a high-demand hex's
  ("High demand", straight above its centre), so it hides neither the area nor the car inside. When that edge is
  more than 150 px above the camera's centre (`_topInView`: out of view under Home's top card), the label goes as
  high as is still in view, above the area's centre and inside it. A label that would cover more than a fifth of a zone or
  demand hex (`_maxCover`, from its pill's estimated size) is left out: zoomed out, where zones are small, a label
  over the zone just north of its own no longer hides it. Short labels are small (11 sp) and every label grows at
  most 1.15× with the phone's large-text setting (`DemandLabel`). Only labels near the camera (`near`, within
  230 × 360 px of its centre, about a phone's map; Home keeps the camera in half zoom steps and 80 px moves) take the
  5 places, so areas off screen don't crowd out the ones in view. **Tap** a zone
  (the smallest one under the finger) or a demand hex (`TtMap.onTap`, both engines) for a sheet (`zone_sheet.dart`):
  what it means ("Fares are 1.3x on trips that start here", "For Auto", "No requests start inside. Drops here are
  fine", "Meet riders at: Gate 2"), when it runs ("5:00 PM – 9:00 PM · Fri, Sat", "Until 8:15 PM" for a Surge now) and
  Directions (not for a no-service zone). Mock mode and the gallery show a demo surge, pickup point and no-pickup zone.
- **Surge and High demand (4 Nov 2026, driver 0.1.3):** two chips over the Home map, **Surge** and **High
  demand**, each with how many areas it has now for the driver's vehicle (`AreaChips`; not during a job or without
  GPS), open D-14c (`Routes.demandAreas`, `/demand-areas?show=surge|busy`, `D14cDemandAreasScreen`): the areas on a
  full-screen map with a Surge · n | High demand · n switch and a list below, nearest first (straight line from where
  the driver was when it opened; the area they are in first, "You're here"), each with Google Maps directions.
  Surge lists the surge zones for the vehicle ("1.3x fare · ends in 1 h 54 min", from the zone's daily hours or its
  `endsAt`, `zoneEnds`) and the demand hexes with a live surge ("1.2x fare · live now"); High demand lists the high
  and busy demand hexes and the busy zones (`areasFor` in `demand_areas.dart`; quiet hexes never). Pins sit on each
  area's top edge: the multiplier for a surge, a flame dot for a busy area, the picked one with its name. Tap a
  row, an area or its pin to show it (`TtMapController.fitTo`: moves the camera even right after a pan, unlike new
  `fitPoints`). No surge: "No surge right now" and a button to the High demand list. It reads the same
  `/demand/hotspots` map as Home (no new API). Gallery: D-14c, D-14d and D-14e (no surge).
- **Go offline asks first (4 Nov 2026, driver 0.1.3):** Home's Go offline buttons show "Go offline?" with Stay
  online, so a tap while the phone goes into a pocket doesn't end the shift.
- **Slim Home panel (4 Nov 2026):** online and waiting, the panel is the nearest busy area, one row ("You're online"
  with a small Go offline, no tip line) and Go To / Stay In (plus the filters row when filters are on), so the map
  has more room.
- **tamiltaxi_ui:** `TtMap.polygons` (`MapPolygon` with fill, stroke, zIndex and a zoom range) on both engines.
- **Hexes only (1 Oct 2026):** no map draws a circle with a radius; areas are hexes, as the service works on H3.
  `TtMap` has no circle zones any more (its old circle `MapZone` was removed; today's `MapZone` is the admin zone above). Live maps draw the API's real H3 outlines; mock mode and
  the Design gallery use look-alikes from `tamiltaxi_data/lib/src/geo/hex_grid.dart` (pointy-top cells with H3's
  average edge per resolution, res 8 children turned 19.1° as in aperture 7): `DemandMap.demo()` (seeded busy
  areas as res-7 hexes + nested res-8, service area as a hex outline) feeds the same `demand_layer.dart` as live.
  S-08 draws the service-area outline from `/demand/hotspots` (live) or the demo outline; S-01 draws the searched
  pickup hex + ring 1; the "location lost" marker is a dashed hexagon. The search radar (`PulseRing`: P-12,
  PP-07, S-02, driver Home online) stays round: it is an animation, not an area
  (`hexagonPath` / `drawDashedHexagon` in `map_markers.dart`). Distance rules (arrival within 250 m, etc.) stay
  GPS distances: they are not drawn.

## 6z. No built-in city

Tamil Taxi grows city by city, so **no code names or locates a city**: every city (name, state, centre, H3 service
cells, zones, fares) is a `City` row added in the admin panel.

- **API:** place search is limited to one active city's service cells, the rider's (no fallback rectangle); driver-map area names
  drop the cities' and states' own names (`areaName(address, notAreas)`) read from the database.
- **API:** `GET /cities` lists the active cities oldest first (`createdAt`, then `id`), so "the first city" below
  never changes by chance.
- **Apps:** `serviceCitiesProvider` (`GET /cities`, the demo city `Seed.demoCity` in mock mode) gives the names used
  in messages ("Choose a pickup in …", S-08 "We're live in …", via `serviceCitiesLabelProvider`) and the driver's
  sign-up city. `CityDefaults.center` (the first city's centre, all of India until the cities load) is where a map
  starts without a pickup or GPS fix, the search-suggestion placeholder and the client Places bias. The rider app
  keeps the phone's last located point on the phone (`LastLocation`, prefs key `tamiltaxi.lastLocation`, read before
  the app starts into `CityDefaults.lastSeen`); the stand-in pickup ("Choose your pickup") sits there instead of at
  the first city, so Home opens where the rider is. Home moves the map to the first GPS fix at once (no slide),
  before the reverse geocode makes it the pickup. A point is in the
  service area when the API said so (reverse geocode or place details); unknown points are checked again by the API
  at booking. S-08 shows the real pin that was outside (route `extra`) and the nearest service city.
- **Admin:** maps start on the first active city (`cityView`), or all of India (`NO_CITY_VIEW`) before any city exists.
- **What still says Coimbatore, on purpose:** seed and demo data (`prisma/seed*.ts`, `Seed`, the mock places and
  their demo route distances), the legal terms' jurisdiction line, and "Made in Coimbatore" (where the app is made,
  not where it runs).

## 7a. Device location in the apps

- **The driver's car glides on the rider's map (6 Oct 2026, SD-1, like Uber's dead reckoning):** P-13, P-16, PP-08 and
  PP-09 used to jump the car to each `trip.location` (~5 s apart). `VehicleGlide` now projects each fix onto the leg's
  road line (`PathRuler`, the approach or the trip route the screen draws) and moves the car along the road at an even
  speed over the gap between the last two fixes (1–6 s), so it follows curves and the route ahead shrinks with it.
  When the next fix is late it keeps going at the last speed for up to 3 s / 40 m (never past the end of the leg),
  then waits; a fix up to 30 m behind (it coasted ahead) holds the car instead of sliding it back. More than 60 m from
  the road line it glides straight; a jump over 1.5 km shows at once. On the road the icon faces the road, off it the
  phone's GPS heading (`trip.location.hdg`); turns are smoothed (~90 % in under a second). Frames every 80 ms only while
  something moves. A rental (no route) moves its camera to each new fix (`VehicleFix.target`), not every frame. The
  ETA still comes from the real fix (`trackOnPath`). Tests: `vehicle_glide_test.dart`.

- **Maps follow position changes:** the Google engine now animates to a new `TtMap.center` (it only read the
  initial camera, so the driver map stayed on the first position); following pauses 15 s after the user pans or
  zooms (only camera moves while a finger is on the map count). Driver offline: last known fix (fused, then
  LocationManager) + a medium-accuracy preview stream (no service, nothing uploaded). Going online uses a position
  under 2 min old instead of waiting for a fresh precise fix (indoors that timed out).
- **Maps re-fit when the screen changes:** `TtMap.fitPoints` was only read on the first build, so a map kept its old
  view when the road route arrived (P-10, PP-06, D-16, D-18), the driver's first GPS fix came in (P-13), or the
  sheet changed the visible area. Both engines now re-fit (Google: animated) when the bounds of `fitPoints`, the
  fit padding, `mapPadding` or the map's size change. An equal list in a new rebuild doesn't move the camera, and
  re-fitting also pauses 15 s after the user pans or zooms.
- **Fits above a sheet (2 Oct 2026):** Android's Google map takes the initial camera before `mapPadding` and keeps
  the view when the padding comes, so a camera aimed at the area above the sheet showed the route in the middle of
  the whole map, behind the sheet (PP-06, P-10, P-12, P-13 and the other trip screens). `_onCreated` places the
  camera again once the map exists. For the same reason a re-fit (new fit points or a new `mapPadding`) is sent on
  the next event-loop turn (`Timer.run`, 13 Nov 2026): GoogleMap sends a new padding only after `didUpdateWidget`, so a
  camera sent at once was framed by the old padding (P-10's route ended behind the raised sheet, or high above the
  lowered one). The fit padding also makes room for what stands beside the points
  (`_fitPaddingOf`): the drop pin, or with `placePins` the route pins, above their points. The pickup and drop marks
  are Google markers (bitmaps, anchored on the point): Flutter widgets laid over the platform map lag behind it while
  it is dragged. (The place name chips, `pickupLabel` / `dropLabel`, were removed on 13 Nov 2026 with P-10's move to
  pins.) So are the badges in
  `TtMap.extraMarkers` whose child is a `MapBadge` (6 Nov 2026): the Home zone and demand labels, the D-14c pins, the
  GPS-lost mark, P-13's ETA bubble and S-08's labels. Each is a bitmap of the child laid out in the marker's box, cropped
  to what it paints (`renderWidgetToTrimmedPng`, so the box's empty part takes no taps), cached per `MapBadge.look`; a
  tap on it reaches `TtMap.onTap` with the marker's point. Other extra markers stay widgets over the map. P-22 fits its route instead of
  guessing a zoom from the distance. `TtMapController.animateTo` glides the Google camera (PP-02 / PP-03 search).
- **Always the real position (live):** both apps read the last known fix at once, then a fresh one. Passenger: the
  pickup and map are the phone's location even outside the service area (banner "Tamil Taxi isn't in your area yet"; the API
  refuses bookings there). Driver: the car marker follows the phone while offline too (nothing uploaded); with no fix
  yet the map shows the city without a made-up car. The Gandhipuram / seed home points are for mock mode only.
- **Permission asked on every visit until given:** on opening Home and whenever the user comes back to the app
  (`AppLifecycleListener.onRestart`, so closing the dialog doesn't re-trigger it). `LocationAccess` (granted,
  serviceOff, denied, deniedForever) drives a banner on Home explaining why location is needed; its button asks again,
  opens location settings (GPS off) or the app's settings page (after "Don't allow" twice).
  Prompts go one at a time through `PermissionPrompts.run` (tamiltaxi_data; 6 Nov 2026): Android cancels a permission
  request made while another dialog is open and reports it as denied, unseen. Signing in asks for notifications
  (`PushService.requestPermission`) just as Home opens and asks for location, so Home's prompt was lost and only the
  locate button asked; now it waits for the notification prompt to be answered (at most 2 min).
- **Driver GPS self-heal (S-16 "GPS signal lost"):** online, the banner shows after 30 s without a fix. From 20 s the
  10 s ticker asks for a one-shot fix (only a fresh one counts) and re-subscribes the position stream (at most every
  20 s, only with the app in the foreground: a location service started from the background gets no while-in-use
  access); stream errors / end also trigger it, as does coming back to the app. "Fix now" restarts GPS, or opens
  location settings when Location is off. Before this, going offline and online was the only cure.
- **Driver needs precise location:** with only "Approximate" allowed (Android 12+ toggle) Play services rewrites the
  5 s request to one fix per 10 min (`dumpsys location`: `(COARSE) Request[@10m …]`), so the driver went "GPS signal
  lost" right after going online. `LocationAccess.approximate` shows a Home banner; going online (always, even with a
  recent offline fix) asks again, which shows Android's "Change to precise location" dialog, else points to app settings.
- **Driver permissions (D-03c, 17 Oct 2026):** `AppPermission` (`lib/state/app_permissions.dart`) is precise location
  ("while using the app"; no background location), notifications, "Display over other apps", Android 14+ full-screen
  notifications and no battery limits (`REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`, Android's one-tap dialog). Live API:
  after the OTP, and at start-up (splash) whenever one is off, `permissionsFirst` sends the driver to D-03c
  (`/permissions?next=…`). Each row asks (system prompt or the matching settings page) and ticks once allowed, checked
  again on every resume; "Continue" opens only when all five are. Mock mode skips it.
- **Driver permission banner (Home):** besides location (its own banner), `missingPermissionsProvider` rechecks the
  others on opening Home and on every resume, in case one was turned off later. The first missing one shows as a
  banner (online too) until allowed; "Allow" shows the system prompt or the matching settings page. None of these
  block going online (location does). Camera/photo-library permission is requested when taking KYC/delivery evidence or choosing a parcel/ticket image.

## 7b. Apps ↔ API (packages/tamiltaxi_data/lib/src/api)

- **Base URL:** `kApiBaseUrl` = `--dart-define=TT_API_URL` (default `http://65.0.233.253:3000/v1`, the AWS staging
  server). `--dart-define=TT_LIVE_API=false` runs the apps on seed data + the trip simulator (widget tests and the
  design gallery always do: they don't apply the overrides).
- **Wiring:** each app's `main()` loads `ApiSession` (token + driver id in SharedPreferences), creates `ApiClient` and runs
  `ProviderScope(overrides: liveApiOverrides(api))`, which swaps every repository provider for its `Api*Repository` and
  sets `isLiveApiProvider`. Screens don't change; flow controllers branch on `isLiveApiProvider`.
- **HTTP:** `ApiClient` (package:http, 20 s timeout). Network errors → `OfflineException` (screens' offline state); API
  errors → `ApiException(status, message)` with the API's user-facing message; 401 clears the session and fires
  `onUnauthorized` (apps go to sign-in).
- **Realtime:** `RealtimeClient` (socket_io_client, websocket, auto-reconnect, re-joins trip rooms). `LiveTrips`
  (passenger: book, status, driver GPS, chat, cancel, rate, restore) and `LiveJobs` (driver: online/offline, offers,
  accept → arrived → start(OTP) → complete, GPS over the socket (`DriverFix`) with a buffered batch / HTTP heartbeat
  fallback, chat, restore).
- **Routes:** `RoadRouter.backend = backendRouter(api)` → `POST /v1/maps/route` (Google on the server, Redis-cached,
  every vehicle as DRIVE), then a local curved-line fallback in live mode. The apps no longer need the app-side Google web-services key
  (key 3) in live mode; places search also goes through the API.
- **Mapping:** `api_mappers.dart` (API enums `GOODS_BIKE` ↔ app `goodsBike`; NO_DRIVERS folds into cancelled; parcel
  details stored as JSON on the trip; the ride OTP doubles as the parcel delivery OTP). Tests: `test/api_mappers_test.dart`.
- **Delivery OTP:** only the sender's app has it (the driver's trip reads hide it). The sender sees it on PP-08 and PP-09
  and sends it to the receiver with the tracking (SMS); at the drop D-22a asks the receiver for it and offers "Call the
  sender" (the booking account) when they don't have it, unless the sender is the receiver.
- **Android:** release builds allow HTTPS only (`res/xml/network_security_config.xml`; the staging IP's plain-HTTP
  exception was removed on 16 Oct 2026 for Google Play's "encrypted in transit"). Debug builds still allow plain HTTP
  to a local API (`src/debug/res/xml/network_security_config.xml`).

## 7c. Push notifications (FCM)

- **Firebase project `tamiltaxi-85a28`** (Spark, free; since 29 Sep 2026, was `rido-93cd3`). Android apps
  `com.tamiltaxi.passenger` and `com.tamiltaxi.driver` share one `google-services.json` (both clients); it is per
  machine and git-ignored (originals and the service-account key in `~/tamiltaxi-secrets/`). Without the file
  the apps build and run without push (the Google Services Gradle plugin is only applied when it exists).
- **API:** `NotificationsModule` (global). `PushService` = firebase-admin (HTTP v1) with the service account from
  `FIREBASE_SERVICE_ACCOUNT_B64` (base64 JSON in the server's `.env`, mode 600; empty = push off, logged). Device
  tokens in `DeviceToken` (token PK, userId, app PASSENGER|DRIVER); `POST /me/devices {token, app}`,
  `DELETE /me/devices/:token`; tokens FCM reports as dead are deleted. Pushes never fail the request: callers use
  `void this.notifier.x(...)` and every `NotifierService` method catches and logs its own errors (DB lookups included,
  28 Sep 2026). `main.ts` also logs any `unhandledRejection` instead of letting Node exit.
- **What is sent (`NotifierService`):**

| Event | To | Channel |
|---|---|---|
| Driver assigned (with OTP), arrived, ride started / parcel picked up, completed / delivered, no drivers | Passenger | `trip_updates` |
| Cancelled by the driver | Passenger | `trip_updates` |
| New request (high priority, TTL = offer seconds, so a late push never shows) | Driver | `ride_requests` |
| Cancelled by the passenger | Driver | `trip_updates` |
| Chat message | The other side | `chat` |
| KYC document rejected (with reason) / all verified ("You're approved!", "Go online to start earning") | Driver | `account` |
| Admin status change: approved ("You're approved!"), reactivated, on hold or rejected (with the admin's reason) | Driver | `account` |
| Admin announcement (active, already started) | Topic `all`, `passengers` or `drivers` | `announcements` |
| SOS (button, "Get help", "not reached safely"; urgent; setting `sosAdminAlert`) | Every ADMIN user's phones (both apps) | `safety` |
| "Is everything OK?" after a long stop mid-ride (urgent; also `safety.check` on the socket) | Passenger (rides only) | `safety` |
| "Your driver changed route. Is everything OK?" (night, more than 1 km off the quoted route) and "Share your trip with a friend?" (night ride start, auto-share off) | Passenger (rides only) | `safety` |
| "Did you reach safely?" 5 min after a night ride is completed (job `safety.arrival-check`) | Passenger | `safety` |
| "Siva, Ooty?" after a ride quote nobody booked, "Going to Tidel Park?" before a usual trip (6k) | Passenger | `suggestions` |
| Admin campaign (festival / weekend, now or scheduled, 6k) | Topic `passengers` | `suggestions` |

- **Apps (`TtPush` in tamiltaxi_data):** Firebase init in `main()` (live mode), Android channels with the same ids,
  notification permission (Android 13+) after sign-in, token registered whenever the session token changes (incl.
  driver sign-up) or FCM rotates it, topics subscribed; sign-out unsubscribes and deletes the token. In the
  background Android shows the notification itself; in the foreground it's shown locally unless the app already shows
  it (passenger: trip updates; driver: requests and trip updates). Taps: passenger trip/chat → reopen the active trip;
  `suggest` → that trip ready to book (P-35 for outstation, else P-10 with the drop, usual pickup and vehicle,
  `routeForSuggestionPush`); `campaign` → its `target` (Home, Outstation, Rentals, Parcel); driver request/trip/chat →
  recover the offer / job; KYC → start route. Channel `suggestions` = "Trip suggestions" (riders can switch it off
  in Android settings).
- **Test:** install both APKs, sign in, then Admin → Announcements → create one for "All" → it arrives on both phones.

---

## 7c8. Driver booking preferences

- **What:** like Namma Yatri's Booking Preferences. Account › Booking preferences
  (`/account/booking-preferences`, `BookingPreferencesScreen`): read requests aloud + language (phone only, §7c9),
  **Go To / Stay In** (a row that opens the same sheet as Home, saved at once), a **Services** row (below),
  **farthest pickup** (Any, 1–10 km, straight line), **trip length** (longer than / shorter than, 2–50 km). Save → `PUT /drivers/me/booking-preferences` with the stored Go To / Stay In and areas kept. Until 30 Sep
  2026 the go-to place was a "Home" saved on the phone only (`goto_home_lat/lng` in shared_preferences, now unused).
- **Services** (3 Oct 2026, like Rapido's Service Manager, our own design; Account › Services, `ServicesScreen`, D-40):
  the vehicle's main service (rides; parcels for goods vehicles) shows **Always on**; the others switch on and off
  (`servicesFor` / `DriverService.availableFor`): **Parcels** for bikes, scooters (on by default) and autos (off by
  default: Parcel on Auto, up to 100 kg inside), **Rentals** and **Outstation** for cabs, **Goods to another town** and
  **Packers & Movers** (with helpers) for goods trucks. Switching one off opens a pause sheet (D-40b): 30 min, 2 hours,
  4 hours or "Until I switch it on", and an optional reason ("Too far", "Long waits", "Low pay"…).
  `PUT /drivers/me/services/:service` stores `pauses.<service> = {until | null, reason}`; a timed pause ends by itself
  (`readPrefs` drops it), "until" also sets the service off. Dispatch skips drivers whose service is off or paused:
  parcels in `TripDriversService` (`noParcelsAmong`), rentals / outstation by `trip.rideMode` and shifting in
  `fittingPrefs`. Older apps' `parcels` in `PUT /drivers/me/booking-preferences` counts only for two-wheelers.
- **Rate card** (Account › Rate card, `RateCardScreen`, D-41): a tab per service (an auto: Auto,
  Parcels; a cab: its tier, Rentals, Outstation; a goods truck: Parcels, Another town; a 3-wheeler also Auto parcels):
  base fare, per km, per minute (not for autos: no time charge), minimum fare, then waiting at the pickup, the night
  fare (auto tabs, while on), peak cap, the rider's extra and the cancellation fee while it is on. From `GET /fares/rate-card` at the driver's GPS fix (`rateCardProvider`).
- **Meter** (10 Nov 2026, D-42 · `D42MeterScreen`, `meterProvider` in `apps/driver/lib/state/meter.dart`): the **Meter**
  tab (next to Home; also Home's Meter button over the map and, during a meter trip, a coral "Meter running · ₹82"
  strip) for a passenger picked up off the app. Start meter shows the driver's rates (`meterRatesProvider`: their
  vehicle's rule from the Rate card, saved in shared_preferences `meter.rates` each time it loads; with no internet the
  saved ones, else the built-in rule), takes the driver **offline** (no requests mid-trip) and opens its own GPS
  stream (`DriverLocator.meterPositions`: high accuracy, every 3 s, foreground service "Meter running"). The geolocator
  plugin has **one stream per app** and hands it to every caller with the first caller's settings, so the session's
  offline preview is stopped first (`DriverSessionController.handGpsToMeter` / `takeGpsBack`); Home's Go online waits
  until the meter ends. **Distance** (`MeterState.withFix`): fixes mocked or worse than 35 m are skipped; the meter
  moves on once 20 m from the last counted point (drift at a signal adds nothing) and counts the whole stretch; faster
  than 39 m/s between points is a jump and skipped; after 30 s without a usable fix the straight line counts × 1.3
  (road factor). **Fare**: `FareEngine.quoteRule` at the km rounded down to 100 m, the time charge on the distance's
  minutes at 18 km/h like a booked trip (none for autos), no peak; the autos' night fare (`AutoNightFare.multiplierFor`,
  IST hours as the API's `isNightIst`) when the meter starts in the night hours. Waiting in traffic adds nothing.
  The trip is saved in shared_preferences `meter.trip` after every counted stretch and restored when Home opens, so it
  carries on after the app is closed or the phone restarts. End trip → Collect (fare lines, the driver's UPI QR
  `UpiQr` with the amount, saved at the start so it works offline) → Done clears it. **Where it started**: the first
  usable fix is the start; the running meter shows it on a small map with the way driven (the counted points, at most
  1,500) and its address, so the passenger can check on the driver's phone where the meter began; the collect view
  says "Started at …". The address comes from `GET /places/reverse` once there is internet ("Near KG Hospital, 100
  Feet Rd, Gandhipuram": landmark, street, area), retried at most every 30 s and once more at End trip.
  **Sent to the server**: End trip puts the trip (`MeterState.toUpload`: the phone's `clientId`, vehicle, start and end
  times, km, fare, night multiplier, start point and address; no route, no passenger) in an outbox on the phone
  (`meter.outbox`) and sends it to `POST /drivers/me/meter-trips`; it stays until the API has it (each app start and
  End trip try again; a 400 drops it). The API (`MeterTripsService`) stores it once per `(driverId, clientId)`
  (a resend or two at once return the same row) and refuses an end before the start, a trip over a day, one ending
  over an hour ahead of the server clock or older than 60 days. `GET /drivers/me/earnings` counts meter trips in the
  total, rides and chart (commission saved only on booked trips) and lists them with `isMeter: true`, `from` = the
  start's address; the driver app shows "Meter · …" with a Meter chip, and the trip sheet "Started at …" and
  "Passenger off the app". Log out sends what is waiting, then clears the trip, the saved rates and the outbox. Not
  yet in admin: ROADMAP "Meter trips in admin".
- **Dispatch:** `booking-prefs.ts` `fitsPrefs()` runs on each search's candidates after the declined / paused filter
  (one `driver.findMany` for those with prefs): pickup km ≤ max, trip km within min–max, and while `goTo.until` is in
  the future the drop must be within 3 km of the go-to or leave at most half of the driver's current distance to it.
  The server sets `until` = now + 2 h (resending the same place keeps the running timer). Filters never change fares.
- **Stay In (30 Sep 2026, like Rapido):** `stayIn {lat, lng, name, radiusKm}`: only trips whose pickup **and** drop are
  within `radiusKm` of the place, for 12 h (`STAY_IN_HOURS`; same place and radius resent = timer kept). One of Go To /
  Stay In at a time: both in one save → 400; saving a go-to turns a stored stay-in off.
- **Saved areas:** `areas` (≤ 6 `{name, lat, lng}`, e.g. Home, the stand) for switching Go To / Stay In on with one
  tap; stored on the server so they survive a new phone.
- **Parcels (bike drivers):** `parcels` (default on): goods-bike parcel requests too (see Dispatch in §6).
- **Older apps:** a save without `stayIn`, `parcels` or `areas` keeps the stored ones (the other filters are cleared
  as before when absent).
- **Home:** online with filters on, a "Filters on · pickup ≤ 2 km · trips over 5 km   Edit" row, so fewer requests
  don't look like a broken app. Account shows the same summary.
- **Go To / Stay In on Home (30 Sep 2026, own design; Rapido has the idea):** online, under "You're online",
  `DirectionRow` (`features/home/widgets/direction_panel.dart`) shows two pill buttons **Go To** / **Stay In**, or
  what is on as a tinted strip ("Going to Home · Only trips towards it · till 4:30 PM", green; "Staying in RS Puram ·
  Only trips within 5 km", navy) with **Change** and ✕ (off). The sheet ("Where do you want trips?") has a Go To /
  Stay In switch, the saved areas (distance from the driver, radio pick, bin to remove), **Add area** (search, "Set
  Home to where I am", "Use where I am" → reverse geocode) and for Stay In the radius chips 3 / 5 / 8 / 12 km; "Turn
  on" / "Update" / "Turn off" save at once (`BookingPrefsController.change`, `saveArea`, `removeArea`). Turning one on
  says the other turns off. The request screen (D-15 / D-20) has the same thing as a one-line bar under its title
  (`RequestDirectionBar`, 30 Sep 2026): "Towards Home · till 4:30 PM" (green) / "Inside RS Puram" (navy) with
  **Change**, or "Go To or Stay In" with **Set**; it opens the same sheet, so the driver can change it without leaving
  the requests. A change reaches the next requests; the open ones stay. The sheet closes with the request screen when
  the last request goes, and the bar is locked while an accept is in flight. (It replaced the per-card "Towards Home"
  tag, which repeated on every card.) The background overlay has no bar.
  A bike driver with parcels on sees "Looking for rides and parcels...".
- **Not yet:** a limit on Go To uses per day, and switching Go To off when the driver reaches the place.

## 7c9. Driver request screen (D-15 / D-20)

- **Swipe to accept:** the Accept button is a `SwipeToConfirm` ("Swipe to accept", green), so a stray touch or a
  phone in a pocket never takes a trip; screen readers accept with a double tap (its semantic tap). Decline stays a
  tap. The background bubble / notification path is unchanged.
- **Voice:** `state/request_voice.dart` reads each new request aloud with the phone's TTS (`flutter_tts`):
  "New ride. 250 rupees. Pickup 0.8 kilometres, Gandhipuram. Trip 6.2 kilometres." (or the Tamil sentence). On by
  default; the speaker button on the request header mutes it (`requestVoiceProvider`, saved in shared_preferences:
  `request_voice_enabled`, `request_voice_language`). No Tamil voice on the phone → "New request" in English. Speech
  stops when the card closes. Live mode only. The manifest declares the `TTS_SERVICE` query (Android 11+).
- **Stacked requests:** a driver can hold up to `maxOpenOffers` requests at once (setting, default 3, admin
  Settings › "Open requests per driver"; 1 = one at a time). Dispatch claims a slot atomically (Lua on the sorted set
  `dispatch:driver:<id>:offers`, score = expiry ms); each trip is still offered to one driver at a time. Accepting
  one sends the driver's other requests straight to their next drivers (no decline or timeout counted). Every closed
  offer emits `trip.offer_closed {tripId}` to that driver. `GET /v1/trips/offers` lists all open ones (oldest
  first); `GET /v1/trips/offer` still returns the oldest for older apps.
  App: `DriverSessionState.queued` (`QueuedOffer`) behind `incoming`. D-15 / D-20 always show `RequestStackView`
  (like Namma Yatri's; the coral single-request takeover is gone, 29 Sep 2026): with two or more a left rail of
  countdown rings with each fare (tap to jump); with one a single full-width card. Each ring shows what sets that
  request apart (`RequestPerk`, `requestPerks`, 30 Sep 2026), else its vehicle: a parcel among rides (box), **Best
  ₹/km** (trending-up, green) and **Closest pickup** (crosshair, navy), each given to one request only by the numbers
  the cards show (a tie gives neither), and Verified; a Butterfly trip shows the butterfly first. The card carries a tag with the same icon, so the
  rail reads at a glance. The whole card swipes too (`_SwipeableCard`): past 35 % of its width right accepts and left
  declines, with a green "Accept" / red "Decline" panel behind it that turns solid (haptic tick) once letting go
  counts; a short drag springs back; nothing swipes while an accept is in flight. The "Swipe to accept" slider stays. A card per request, soonest to close on top, with rating / vehicle / parcel tags (Go To / Stay In is the bar above the cards),
  fare and ₹/km (the rider's extra as "₹50 + ₹20" in green plus a "Rider added ₹20 extra" line; the rail shows
  "₹50" and "+₹20"; voice: "50 rupees plus 20 extra"), pickup distance · min and address, trip km · min and drop address, a ✕ inside its own ring with
  the seconds left under it (red for the last 5), and
  its own "Swipe to accept" (`acceptOffer` / `declineOffer`; the others lock while one is being accepted). Each new
  request is read aloud. A bike driver's stack can mix rides and parcels: the title says "2 requests" and accepting
  goes to D-16 or D-21 by the accepted request (`acceptedRoute`). A `trip.offer` for a trip already on screen (the
  rider added extra) updates that card's fare and keeps its countdown; the overlay re-sends when a fare changes. Decline, timeout, a failed accept or `trip.offer_closed` drop that card; none left → Home. Home pushes the card only when a request appears from none. In the background the
  overlay shows the same list: the app sends `{cmd: offer, offer, others}` whenever the stack changes, and the
  overlay answers `accept | decline | timeout` with the trip id (`acceptOffer` / `declineOffer`). Overlay cards hide
  the voice toggle (the overlay isolate has no ProviderScope; the toggle drew a grey error screen there). Every open
  request's notification (the FCM handler posts one per offer) is cleared once the app is in front, and a closed one
  in the background too (`BackgroundOffers`, which also re-syncs when only the stack changes). Offer time is the
  admin "Offer time" setting (5–120 s, default 15); the apps follow it.

## 7d. Driver app in the background (apps/driver/lib/overlay)

- **Floating bubble:** while online and the app is in the background, a draggable Tamil Taxi bubble is drawn over other
  apps (`flutter_overlay_window`, SYSTEM_ALERT_WINDOW, asked once with an explanation when going online; the app
  works without it). Tap → back to Tamil Taxi. Hidden in the foreground, offline or after sign-out.
  The bubble is a foreground service, so Android requires a notification: `MainActivity` pre-creates the plugin's
  channel (`"Overlay Channel"`) at IMPORTANCE_MIN so it stays silent and collapsed (a channel keeps its first
  importance; phones that already had the plugin's default channel need a reinstall). `drawable/notification_icon`
  overrides the plugin's icon with the Tamil Taxi mark.
- **Patched plugin:** `packages/flutter_overlay_window` is a vendored copy of 0.5.0 (`dependency_overrides` in the driver
  pubspec) with fixes listed in its `TT_PATCHES.md`: no sticky restarts (orphan bubbles), no self-stop after
  re-showing, native tap-to-open with a drag slop (drags opened the app; taps went through the app's engine),
  `closeOverlay` always stops and always answers (a missing answer froze the bubble queue), broadcast listener.
  `BackgroundOffers` asks the plugin whether the window is really up, shows the bubble 0.6 s after going to the
  background, re-checks 0.8 s / 2.5 s after coming back, and bounds every platform call (tests:
  `test/background_offers_test.dart` with an async fake of the native side).
- **Engine outlives the screen:** `MainActivity.provideFlutterEngine` returns one engine cached for the process
  (`FlutterEngineCache`, id `tt_main`) and `shouldDestroyEngineWithHost` is false. Android may destroy a background
  app's Activity while the process lives on (the online GPS service keeps it); the default FlutterActivity destroyed
  its engine too, so the bubble / reopening started the app from scratch and the "start offline" rule took the
  driver offline. `AppLifecycleState.detached` counts as background for the bubble.
- **One app instance:** `MainActivity` is `singleTask` with the default task affinity, and "open app" (bubble tap,
  after Accept) moves the existing task to the front (`ActivityManager.appTasks`). With the template's
  `taskAffinity=""` every such launch started a second copy (splash again, two engines, overlay messages to the wrong
  one: Accept spinning forever).
- **Verified on a Nothing Phone (1), Android 16, 26 Sep 2026** (adb): online → Home → bubble; tap → same app, still
  online; Home → bubble again; launcher → no restart; request while minimised → full-screen card; Accept → job screen
  in front (DRIVER_ASSIGNED); Decline → bubble + NO_DRIVERS; timeout → bubble, re-offer → card again.
- **Bugs found on the device and fixed:** bubble parked off screen (x = -186 px) because a minimised app reported a
  1×1 screen (overlay measures itself, plugin clamps on screen); the FCM background engine took over the overlay's
  message channel so Accept went nowhere (plugin: only the Activity engine owns it); the card height used a guessed
  844 dp (now MATCH_PARENT); FLAG_INSISTENT rang non-stop (now one ring per request, `onlyAlertOnce`).
- **Request card safety:** Decline / timeout close the card at once; Accept gives up after 12 s ("Tamil Taxi didn't
  respond", opens the app); an error closes the card after 2.5 s; a ✕ always returns to the bubble and opens Tamil Taxi.
- **Never online by itself:** the app always starts offline; if the API still has the driver online (app killed while
  online) it is set offline. Only an unfinished job restores the online state. A trip that timed out on the phone
  can be offered again by dispatch (only accepted / declined trips are ignored afterwards).
- **Full-screen request:** a `trip.offer` arriving in the background (the socket stays up thanks to the GPS
  foreground service) expands the overlay into a full-screen card (fare, pickup → drop, distance / ETA, customer,
  server countdown, Accept / Decline) with a ringing high-priority notification. The overlay runs in its own engine
  (`overlayMain`) and only exchanges messages (`overlay_protocol.dart`); API calls stay in the main isolate. Accept →
  job screen and the app comes to the front; Decline / timeout → back to the bubble.
- **Fallback:** without the overlay permission, or if the process was killed, the `ride_requests` notification uses a
  full-screen intent (USE_FULL_SCREEN_INTENT; Android 14+ checks `canUseFullScreenIntent` via `MainActivity` and
  links to the settings page once). Opening it shows the request card (`currentOffer`).
- **Location check UI:** `too_far_sheet.dart` (`runWithFarCheck`) wraps Arrived / End ride / Reached pickup /
  Complete delivery: on `TOO_FAR` it shows the distance, reason chips + "Other", Navigate, and "Continue anyway".
- **Uploads:** KYC photos are resized to ≤1600 px at quality 80 before upload.

---

## 7e. Screen transitions (apps)

Both apps share `TtPageTransitionsBuilder` (`packages/tamiltaxi_ui/lib/src/theme/tt_transitions.dart`), set as
`pageTransitionsTheme` in `TtTheme.light`, so every go_router / Navigator page uses it: the new page slides in 8 % from
the right and fades in (320 ms in, 260 ms back, ease-out cubic), the page under it drifts 5 % left; full-screen
dialogs rise from the bottom. iOS and macOS keep the Cupertino swipe-back transition.

## 8. Testing and quality

| Package | Checks |
|---|---|
| tamiltaxi_data | fare engine unit tests (₹35/110/132 with no peak; design ₹38/121/145, ₹49/180/420 at 1.1x; lines add up) + shared cases `test/fixtures/fare_cases.json` (also run by the API spec, so the engines can't drift) |
| tamiltaxi_ui | formatter tests |
| passenger / driver | every Design gallery frame at 360 and 430 px, main-path flow tests (fast mode, fake time); `test/tool/design_export_test.dart` (skipped unless `OUT_DIR` is set) renders every screen for `docs/design` |
| tamiltaxi_data (geo) | `hex_grid_test.dart`: disk sizes, regular hexagons of H3 edge length, neighbours share an edge, outline ring, demo demand map |
| api | unit (fare engine incl. the shared `fare_cases.json`, transitions, maps service, polyline) + e2e (full ride lifecycle, fallbacks) |
| web | Vitest: Play Store links match each app's `applicationId`, every sitemap page exists, legal docs are dated with a contact, privacy links to account deletion |
| admin | Vitest unit: ₹ Indian formatting, IST dates, paging/URL builder, API URL + error helpers, safe post-login redirect, JWT role/expiry check, fare preview = API engine (₹38 demo trip at 1.1x), H3 circle fill/undo, settings validation |

`npm run check` must pass with zero analyzer issues before merging.

---

## 9. Android build notes

- Impeller runs on **OpenGL ES** (`io.flutter.embedding.android.ImpellerBackend=opengles` in both manifests): the
  Vulkan backend lagged frames on MediaTek/Mali devices (bottom sheet looked stuck).
- Permissions: INTERNET, ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION (passenger).
- **Logo (13 Oct 2026, both apps):** the owner's ChatGPT brand board, "Clean White" variant: a navy front-view
  car with a yellow checkered roof sign, a coral pin and road, "தமிழ்" in the board's custom bold Tamil lettering
  (checked letter by letter: த · மி · ழ்) and "— TAXI —" in coral. Redrawn at full size by ChatGPT (art and prompt
  in `docs/private/brand/logo-clean-white/`, git-ignored). The master is
  `docs/design/assets/logo/tamil-taxi.png` (1024 × 984, 256 colours, 55 KB; since 14 Oct 2026, with the other
  design assets, see [docs/design/assets/](../design/assets/README.md)). `scripts/brand_icons.py passenger` copies it
  to `apps/passenger/assets/brand/logo.png` (shown with `RiderLogo`), writes the 512 px Play Store icon to
  `docs/design/assets/app-icon/` and builds everything else from it: white adaptive icon (`ic_launcher_bg` white, the logo 47 % of the 108 dp foreground, a one-colour
  `ic_launcher_monochrome`), legacy `ic_launcher.png` (white rounded square), `splash_icon.png` (Android 12+) and
  `splash_logo.png` (older), both 136 × 131 dp on `@color/splash_background` (white; `ic_launcher_background`
  stays coral because it is also the notification accent), and the gallery's `launcher_rider.png`. P-01 is white
  with the logo at the window centre, 136 dp wide like the native splash; its 2 s intro is a soft bounce (to 1.06)
  then the tagline. P-02 shows the logo at the top of the coral panel (64 dp high), About above the version
  (160 dp). **Driver:** the same art with "DRIVER" under TAXI (navy Montserrat SemiBold, letter-spaced; owner's
  pick "D3" of three badges, composed with PIL so the art above is exactly the rider's), master
  `docs/design/assets/logo/tamil-taxi-driver.png` (954 × 1024), copied to `apps/driver/assets/brand/logo.png` and
  shown with `DriverLogo`; `scripts/brand_icons.py driver`
  builds the same set (the splash logo is 129 × 138 dp: a taller logo has to shrink to stay inside the 192 dp
  circle) plus `assets/brand/tt_icon.png`, the floating bubble (the logo on white, clipped round). D-01 is white
  with the logo where the native splash drew it (the coral DRIVER tag is gone, it is in the logo); D-02 shows it
  at the top of the panel (72 dp high). `DriverWordmark` and `DriverTag` were removed.
- Until 13 Oct 2026 (replaced by the logo above in both apps; kept here for the record): launcher icons and native
  splash (30 Sep 2026, "kolam" set, the winner of a judged 8-concept round): "தமிழ்"
  (Anek Tamil 800) over "Taxi" (Anek Latin 635 on the rider, 622 on the driver; road x, pulli-shaped i dot) inside
  a pulli-kolam ring. Rider: coral disc on navy; driver: navy disc with a yellow DRIVER band. Adaptive icons use an
  image background layer (`mipmap-*/ic_launcher_bg.png`: ring, colours, band) under `ic_launcher_foreground` (the
  name, plus DRIVER on the driver) and `ic_launcher_monochrome` (Android 13 themed); legacy `ic_launcher.png` sizes
  up to 96 px use a bolder dotted ring. Splash, same name everywhere: Android ≤ 11 `drawable-nodpi/splash_logo.png`
  (130×113 dp in `launch_background.xml`); Android 12+ `drawable-xxxhdpi/splash_icon.png` (288 dp at 4x) on
  `@color/ic_launcher_background`, set in `values-v31` and `values-night-v31` (night outranks the API level, so
  dark mode needs its own copy); then the Flutter splash (P-01 / D-01) draws the same name with `TtAppName`
  (vector, `TtLogoPaths.appName`) at the window centre, so the hand-off doesn't jump.
  **Rider intro (1 Oct 2026):** P-01 then plays a 2 s animation (`SimTimings.intro`, a third in fast mode) and
  routes on when it ends: 0.2–0.9 s the rider icon's pulli-kolam ring draws itself clockwise from the road at the
  bottom and its yellow pulli pop in (`KolamRing`, geometry ported from the icon build so it matches the icon);
  0.5–1.2 s the lane dashes glide along the x's over-road (`TtAppName.laneShift`: `AppNameRoad.nameAt` fills the
  dashes in and cuts moved ones out of the road band only, with path operations at ×1000 because Skia drops cuts
  at unit scale; two periods end where they started) while the name bounces to 1.05; 1.2–1.6 s the ring widens
  and fades; 1.6–2.0 s the tagline rises in. The first frame is the native splash (name only), the last is the
  old static P-01. "Remove animations" (`MediaQuery.disableAnimations`) shows the last frame for 1.5 s instead;
  the Design gallery shows the last frame and replays on tap. Preview frames: `test/tool/intro_frames_test.dart`
  (1080 × 1920, 30 fps; ffmpeg command in the file).
  **Welcome screen (8 Oct 2026):** driver D-02 and rider P-02 are one screen each, no carousel (owner: clean and
  simple, like Ola's): `TtWelcomeView` draws a soft coral panel with the wordmark and one picture, then the
  headline, one short line and "Continue with phone number". Driver: "Drive and keep 100% of every fare" → D-03
  in sign-up mode, which also serves registered drivers (the OTP result sends them home with "Welcome back!"), so
  there is no separate Log in link. Rider: "Rides and parcels at fair prices" → marks the welcome as seen → P-03.
  The terms line stays on D-03 / P-03. Headline and line wrap into even lines (no single word on the last line,
  re-measured when fonts load). The picture rises and fades in once (0.7 s); "Remove animations" and the Design
  gallery show it at once. Pictures: `apps/driver/assets/onboarding/keep_fare.webp` and
  `apps/passenger/assets/onboarding/choose_ride.webp` (WebP, 960 px, ~110–135 KB), made with ChatGPT image
  generation to match the vehicle miniatures; prompts and the trim / WebP step are in
  [docs/design/onboarding/prompts.md](../design/onboarding/prompts.md). `ic_notification` is the
  name alone as a white silhouette (from the rider `ic_launcher_foreground`; also the overlay's foreground-service
  notification, flutter_overlay_window patch 10) and the driver bubble (`assets/brand/tt_icon.png`) is the driver
  launcher icon (30 Sep 2026: the road x alone read as the X / Twitter logo, so it is used nowhere on its own).
  The in-app logo elsewhere stays the English `TtWordmark`. Rendered from the separate `tamiltaxi-logo` kit (`round9-creative/final-kolam`, installed with
  `tools/install_kolam_icons.py`), not drawn by hand.
- Release signing (16 Oct 2026): app bundles (`flutter build appbundle`, for Google Play) are signed with the upload
  key named in `android/key.properties` (git-ignored; one keystore for both apps, kept outside the repo, details in
  `credentials.local.md`). APKs (`build_apks.sh`, `flutter run --release`) stay on the debug keys, which the Maps key
  restriction and the WhatsApp autofill templates match. Without `key.properties` a bundle falls back to the debug
  keys, which Google Play rejects. Installs from Play carry Play's app signing key instead (see docs/play-store).

---

## 9b. AWS deployment (single EC2, low cost)

Everything (Postgres, Redis, API, admin) runs with Docker Compose on one EC2 instance. **On the domain since 4 Nov
2026:** `https://api.tamiltaxi.co.in` and `https://admin.tamiltaxi.co.in` (A records at GoDaddy → the Elastic IP).
The older **sslip.io names** (27 Sep 2026) are still served beside them: `https://api.65-0-233-253.sslip.io` (the apps
up to 0.1.1 call it) and `https://admin.65-0-233-253.sslip.io` (sslip.io resolves a name to the IP inside it). Caddy
gets free Let's Encrypt certificates for every name and renews them. Plain `http://65.0.233.253:3000` / `:3001` still
work until those ports are closed.

| Item | Value |
|---|---|
| Account / region | `025540956707` / ap-south-1 (Mumbai) since 12 Dec 2026, AWS CLI profile `tamiltaxi` (IAM user `tamiltaxi-devops`; it can't change IAM policies, the owner adds those). Moved from the old account `786020471552` (profile `rido`, IAM user `rido-deployer` with `AmazonEC2FullAccess` and the read-only `cost-explorer-read`; shared with other projects), see "Moved to a new AWS account" below |
| Instance | `i-0b6aa052b4257d3f3` (`tamiltaxi-server`), t3a.small (2 vCPU, 2 GB; CPU credits unlimited), ap-south-1a, Ubuntu 24.04, 20 GB gp3 (encrypted, kept if the instance is terminated), 2 GB swap, termination protection on |
| Public IP | Elastic IP **65.0.233.253**: API `http://65.0.233.253:3000/v1`, admin `http://65.0.233.253:3001` |
| Security group | `sg-0827599e32d66aa5b` (`tamiltaxi-web`): 80 + 443 public (Caddy); 22 only for the deploying machine's IP, opened for a deploy and closed after. 3000–3001 are closed since the move (release builds can't use plain HTTP; the `http://65.0.233.253:3000` address only ever worked in debug builds). Postgres/Redis not published |
| SSH | `ssh -i ~/.ssh/rido-key.pem ubuntu@65.0.233.253` |
| On server | `/opt/tamiltaxi`: `docker-compose.yml`, `docker-compose.prod.yml` (removes DB/Redis host ports; from the deploy after `96499af` also mounts `/opt/tamiltaxi/backups:/backups:ro` into `api`), `.env` (generated JWT secret + DB password, `S3_BUCKET`, `BACKUP_DIR=/backups`, mode 600) |
| Uploads (S3) | Bucket `tamiltaxi-uploads-025540956707` (ap-south-1): all public access blocked, SSE-S3 default encryption, ACLs off. The instance role `tamiltaxi-ec2-uploads` (inline `kyc-files`) may Get/Put/Delete `kyc/*` and List with prefix `kyc/` (no keys on the server); inline `db-backups` may only Put to `tamiltaxi-backups-025540956707/db/*`. IMDSv2 required, hop limit 2 (so the API container can reach instance credentials) |

**Seed prod** (the image has no TS sources, so seeders run locally through an SSH tunnel; ids `demo_…`, removable with `--clear`):

```bash
PGIP=$(ssh -i ~/.ssh/rido-key.pem ubuntu@65.0.233.253 "docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' tamiltaxi-postgres-1")
ssh -i ~/.ssh/rido-key.pem -f -N -L 15432:$PGIP:5432 ubuntu@65.0.233.253
DATABASE_URL="postgresql://tamiltaxi:<POSTGRES_PASSWORD from /opt/tamiltaxi/.env>@127.0.0.1:15432/tamiltaxi" npm run seed:demo-people -w @tamiltaxi/api
```

**Test drivers on staging** (28 Sep 2026): the image has the Prisma sources and `tsx`, so the seeder runs inside the
API container with its own `DATABASE_URL`. Their shared placeholder photo is `kyc/test-driver-avatar.png` in the bucket.

```bash
scp -i ~/.ssh/rido-key.pem apps/api/prisma/seed-test-drivers.ts ubuntu@65.0.233.253:/tmp/
ssh -i ~/.ssh/rido-key.pem ubuntu@65.0.233.253 'docker cp /tmp/seed-test-drivers.ts tamiltaxi-api-1:/repo/apps/api/prisma/ && docker exec -w /repo/apps/api tamiltaxi-api-1 npx tsx prisma/seed-test-drivers.ts --photo test-driver-avatar.png'
```

**Test trips on staging** (`scripts/book_test_trip.py`): test riders book up to 4 rides or parcels around a driver so
the requests arrive and stack in the driver app; `--mix` (bike: rides and parcels), `--extra 20` (rider's extra),
`--women [preferred|only]` (Butterfly, from women test riders whose profile it sets to FEMALE; rides only; sign in as
a woman test driver: 9100000102 Priya (cab), 9100000602 Divya (bike)); `cancel` cancels what they booked. It reads
the sign-in code and the driver over SSH, which fails in 10 s with a hint when port 22 doesn't allow your IP.

```bash
python3 scripts/book_test_trip.py book --driver 9100000102 --women preferred --count 3   # at Priya's live GPS
python3 scripts/book_test_trip.py cancel
```

Seeded 26 Sep 2026: 2,000 demo trips + demo people.

**Deployed 27 Sep 2026:** Didit identity checks (migrations `identity_verification`, `identity_documents`), Caddy on
the sslip.io names (Let's Encrypt certificates issued on first start), `ADMIN_COOKIE_SECURE=true` (sign in to the admin
at `https://admin.65-0-233-253.sslip.io`; the old `:3001` URL can no longer keep a session). Server backups of the
previous files: `/opt/tamiltaxi/.env.bak-202609271304`, `docker-compose.yml.bak-*`.

**Deployed 28 Sep 2026:** Butterfly + pickup ETA (migration `butterfly`), "Who's riding?" (`trip_rider`), driver
cancel fix, driver gender at sign-up. All people and trips were cleared first (dev data; admins and config kept).

**Deployed 28 Sep 2026 (second):** the Namma Yatri comparison work (`e6da5f1..3cc68cf`): guarded trip transitions, one
offer and one trip per driver, OTP tries, rating sums, server-trusted GPS, peak 1.0 default, Redis job runner,
cancel codes and reassign, timeout jobs, GPS breadcrumbs and review flags, waiting charge, fault verdict,
cancellation fee (off), driver pauses, dispatch ranking, share link, server SOS and safety checks. 11 migrations
applied on start. No `currentMultiplier` row was stored, so the new 1.0 default applies. **Pending:** add
`SHARE_BASE_URL=https://admin.65-0-233-253.sslip.io` to `/opt/tamiltaxi/.env` and restart the API (share links point at
localhost until then). Install the new APKs: older driver builds send no trip GPS, so their trips land in Needs review.

**Deployed 29 Sep 2026:** driver Home demand chip with area names, D-07 cards + Help, swipe to accept + voice,
booking preferences (migration `driver_booking_prefs` applied on start), stacked requests (`maxOpenOffers` 3 by
default, no row stored) (`fdb7f15..619b77e`). Checked live: `/health` 200, hotspots carry `name`,
`GET/PUT /drivers/me/booking-preferences` and `GET /trips/offers` work for a test driver (prefs cleared after).
`SHARE_BASE_URL` is set on the server. Drivers need the new APK for voice, swipe, preferences and stacked cards.

**Deployed 29 Sep 2026:** `DEV_OTP_CODE` (secret 6 digits in `/opt/tamiltaxi/.env`, value in the git-ignored
`credentials.local.md`): staging no longer accepts any OTP. Checked live: a wrong code gets 401, the secret code 200.

**Deployed 29 Sep 2026 (rename):** staging moved from `/opt/rido` (compose project `rido`) to `/opt/tamiltaxi`
(project `tamiltaxi`, images `tamiltaxi-api:local` / `tamiltaxi-admin:local`). The database was dumped
(`~/rido-20260929.dump` on the server), restored into the new `tamiltaxi` database and user with the same password,
and the Caddy and uploads volumes were copied, so data and HTTPS certificates carried over (19 users, 44 trips).
Checked live: `/health` 200, admin sign-in page, app-config. Rollback: the old `rido_*` volumes, `/opt/rido` and the
dump are kept; delete them once the new stack has run for a week (`docker volume rm rido_postgres-data rido_redis-data
rido_uploads rido_caddy_data rido_caddy_config`).

**Deployed 30 Sep 2026:** parcel on bike, Go To / Stay In with saved areas, the rider's extra (`94ad380..e6a91bf`,
no migrations). Checked live: `/health` 200, admin login 200, `POST /trips/:id/extra` exists (401 without a token), and
for the bike test driver `+919100000601` Stay In saves with a 12 h timer, `parcels: false` saves, Go To + Stay In
together is refused (400) and Go To turns Stay In off (prefs restored after). The previous images are kept as
`tamiltaxi-api:prev` / `tamiltaxi-admin:prev` (rollback: tag them back to `:local` and `up -d --no-build`). Apps need
new APKs for the features.

**Deployed 1 Oct 2026:** admin manual approval + Approvals queue, regrouped sidebar, faster list views, admin people
API (`ccbe555..b343de1`; the website `apps/web` isn't deployed). Migrations `admin_list_indexes` and `admin_notes`
applied on start; DB dump first at `~/tamiltaxi-20261001.dump` on the server. Slim upload (3.3 MB): only
`package-lock.json` had changed, for the website's packages. Rollback images: `tamiltaxi-api:prev` /
`tamiltaxi-admin:prev` (the 30 Sep build); the older ones are `:prev-0930a`. Checked live: `/health` 200, admin
login 200, signed-in `GET /admin/approvals` (counts, `autoApprove` true), drivers with status counts and no UPI IDs in
the list, rider / trip filters, activity and notes 200. `rido-sg` also allows `110.226.112.45` (SSH, 1 Oct).

**Deployed 1 Oct 2026 (second):** the admin screens for people (More menu, notes, history, Remind), the Ctrl+K
search and the new dashboard (`59d5155..fb74b51`, no migrations, slim upload). Rollback: `:prev` is the morning build,
`:prev-0930b` the 30 Sep one. Checked live: `/health` 200, `GET /admin/search` 200, signed-in admin dashboard shows
"Needs attention", `/drivers/approvals` and `/api/search` 200.

**Deployed 2 Oct 2026:** ride tiers (Scooty, Auto Priority, Sedan, SUV), nearby vehicles, cab rentals, outstation
and trips booked for later, goods to another town, house shifting (only to movers who switched it on), per-city prices
for those services (admin › City › Rentals & more), the admin audit-row fix (`fb74b51..c0cf159`). Migrations
`ride_tiers`, `ride_modes_scheduled`, `house_shifting` and `city_mode_pricing` applied on start; DB dump first at
`~/tamiltaxi-20261002.dump`. Slim upload (3.4 MB): no package files or Dockerfiles had changed; besides the build
outputs it carried `apps/api/prisma` (the new migrations) and `src/modules/subscriptions/plan-prices.ts` (the seed
reads it; it had new tiers). Rollback: `:prev` is the 1 Oct (second) build, `:prev-1001a` the 1 Oct morning one.
Checked live: `/health` 200, `GET /fares/rates` (four sections, 8 packages), signed-in
`GET /admin/cities/coimbatore/pricing` (all built-in), an unknown section 400, the admin "Rentals & more" tab, a
shifting quote and rental quotes, and for test drivers the shifting opt-in (pickup `+919100000501` on with 3 helpers,
then off again; bike `+919100000601` refused with 400). `rido-sg` also allows `110.226.112.99` (SSH, 2 Oct). Apps need
new APKs for the new screens.

**Deployed 3 Oct 2026:** interrupted Claude audit completion, API/admin image source `e108838`, API/admin staging deployment. The four migrations `daily_selfie_check`, `trip_photos`, `ticket_attachment` and
`account_deletion` applied successfully. API/admin containers passed health checks. Public HTTPS checks returned 200
for API health, app-config, admin login and website home/privacy/terms/delete-account. Signed-in admin dashboard,
approvals, users, support, settings and search returned 200, as did the corresponding API reads. Unauthenticated
fare quotes/shifting quotes and place autocomplete returned 401; public rate cards still returned 200. The temporary website preview was then disabled at the owner's request; website publishing uses the existing external hosting integration.
The deployment used a 4.6 MB artifact archive layered over the previous images (package/Dockerfile dependencies
were unchanged). Database/config backup: `/opt/tamiltaxi/backups/20261003-e108838`; rollback images:
`tamiltaxi-api:rollback-20261003-e108838` / `tamiltaxi-admin:rollback-20261003-e108838`.

**Deployed 5 Oct 2026:** the 5 Oct flow-audit fixes (`7dfab13..c893959`): deleted accounts' tokens stay rejected
without Redis, drivers can book in the passenger app (never offered their own trip), a scheduled trip waits while the
rider has one under way, and `POST /trips/:id/payment` stores "Received on UPI". API only: the admin image rebuilt
entirely from cache, identical to the running one. No migrations (`auto_parcel` was already applied on 3 Oct). A
0.8 MB slim release (`releases/c893959`, `api/` over the previous image). Backup: `/opt/tamiltaxi/backups/20261005-c893959`
(database dump, compose files, Caddyfile); rollback image `tamiltaxi-api:rollback-20261005-c893959` (tag it back to
`:local`, then `up -d --no-build api`). Checked live: `/health`, app-config and admin login 200; the payment route 401
without a token (unknown routes 404); inside the API container, for test driver `+919100000601`: a passenger-app token is
PASSENGER without `driverId`, `/drivers/me` 403 with it and 200 with a driver-app token, the payment route 404 for an
unknown trip, 400 for a bad mode and 403 for a rider. No trips were booked. APKs from `c893959` in `dist/`
(`staging-release-20261005.json`); drivers need the new driver APK for "Received on UPI".

**Deployed 10 Oct 2026:** API and admin at `21ed3a6` (`c893959..21ed3a6`): requests go to several drivers at once
(`offerFanOut` 3, no row stored), one ride OTP per rider (migration `ride_otp` applied on start), `GET /drivers/nearby`
marker ids and `driverLocation` in trip reads, no Contribute block in app-config, the delivery OTP on PP-09. A 3.5 MB
slim release (`releases/21ed3a6`: `api/` and `admin/` over the previous images; no package files or Dockerfiles had
changed). Backup: `/opt/tamiltaxi/backups/20261010-21ed3a6` (database dump, compose files, Caddyfile); rollback images
`tamiltaxi-api:rollback-20261010-21ed3a6` / `tamiltaxi-admin:rollback-20261010-21ed3a6` (tag them back to `:local`,
then `up -d --no-build api admin`). Checked live: `/health`, app-config and admin login 200; inside the API container
the signed-in `GET /admin/settings` has `offerFanOut` 3, and for test driver `+919100000601` `GET /trips/offers` 200
and an accept of an unknown trip 409. No trips were booked. `rido-sg` also allows `117.96.215.176` (SSH, 10 Oct).

**Deployed 15 Oct 2026:** API only at `6aad7ba` (admin unchanged at `21ed3a6`): login codes on WhatsApp through WATX,
see "Login codes on WhatsApp" in 6. `WATX_API_KEY` added to `/opt/tamiltaxi/.env` (value in the git-ignored
`credentials.local.md`); `OTP_DEV_MODE` stays true, so the WhatsApp code and `DEV_OTP_CODE` both sign in. A 0.5 MB
slim release (`releases/6aad7ba`: only `dist/` over the running image; no package files, Dockerfiles or migrations had
changed since `21ed3a6`). Backup: `/opt/tamiltaxi/backups/20261015-6aad7ba` (database dump, compose files, Caddyfile,
`.env`); rollback image `tamiltaxi-api:rollback-20261015-6aad7ba` (tag it back to `:local`, then `up -d --no-build api`;
removing the `WATX_API_KEY` line alone stops the messages). Checked live: `/health`, app-config and admin login 200;
`POST /auth/otp` with an unknown `app` 400; from inside the API container WATX accepts the key (a made-up template to a
malformed number reached Meta and was refused there; a wrong key gets 401). No WhatsApp message was sent. `rido-sg` also
allows `49.206.113.163` (SSH, 15 Oct).

**Deployed 15 Oct 2026 (second):** API and admin at `a1c3b05`: Splash & banners (6j; migration `promos` applied on
start). A 3.5 MB slim release (`releases/a1c3b05`: the API's `dist/`, `prisma/` and `src/generated/` and the admin's
`apps/admin` over the running images; no package files or Dockerfiles had changed). Backup:
`/opt/tamiltaxi/backups/20261015-a1c3b05` (database dump, compose files, Caddyfile, `.env`); rollback images
`tamiltaxi-api:rollback-20261015-a1c3b05` / `tamiltaxi-admin:rollback-20261015-a1c3b05` (tag them back to `:local`,
then `up -d --no-build api admin`). Checked live: `/health`, app-config and admin login 200; `GET /v1/promos` answers
`{splash: null, banners: []}`; with an admin token a banner scheduled for 2030 uploaded (201), stayed out of
`/promos`, its picture came back `image/png` with the year-long immutable cache and `nosniff`, the admin page listed
it as Scheduled with its thumbnail (`/promo-images/<id>` 200), and Delete removed it (picture 404 after). No rider ever
saw it.
Then admin only at `2cdcc95` (the banner × wording; `releases/2cdcc95`, rollback image
`tamiltaxi-admin:rollback-20261015-2cdcc95`): healthy, login 200, the page says "hides one until the app restarts".

**Deployed 15 Oct 2026 (third):** API and admin at `74cc68b`: automations (6k; migration `automations` applied on
start), the admin sidebar in tabs and Settings in two panes (6b). A 3.5 MB slim release (`releases/74cc68b`: the
API's `dist/`, `prisma/` and `src/generated/` and the admin's `apps/admin` over the running images; no package files or
Dockerfiles had changed). The local API image build failed in `npm ci` (ECONNRESET on mobile data), so the API outputs
were built locally exactly as the Dockerfile does (`prisma generate && nest build`; the generated client has no native
binaries). Backup: `/opt/tamiltaxi/backups/20261015-74cc68b` (database dump, compose files, Caddyfile, `.env`);
rollback images `tamiltaxi-api:rollback-20261015-74cc68b` / `tamiltaxi-admin:rollback-20261015-74cc68b` (tag them
back to `:local`, then `up -d --no-build api admin`). Checked live: `/health`, app-config and admin login 200;
`GET /admin/automations` answers zero counts; a campaign scheduled for 2030 was created, cancelled and deleted (never
sent), a past time got 400; the signed-in Automations page renders. `rido-sg` also allows `157.50.7.24` (SSH, 15 Oct).

**Deployed 16 Oct 2026:** API only at `824a1c1` (admin unchanged at `74cc68b`): store-review numbers, see "Login codes on
WhatsApp" in 6. `/opt/tamiltaxi/.env` gained `OTP_REVIEW_PHONES=+919876500001,+919100000101` (the Play reviewer rider
and driver) and `OTP_REVIEW_CODE` (the same value as `DEV_OTP_CODE`); `docker-compose.yml` passes both. A 0.5 MB slim
release (`releases/824a1c1`: only the API's `dist/` over the running image; no package files, Dockerfiles or
migrations had changed since `74cc68b`). Backup: `/opt/tamiltaxi/backups/20261016-824a1c1` (database dump, compose
files, Caddyfile, `.env`); rollback image `tamiltaxi-api:rollback-20261016-824a1c1` (tag it back to `:local`, then
`up -d --no-build api`). Checked live: `/health`, app-config and admin login 200; `POST /auth/otp` for both review
numbers 200 with "Review phone …: no WhatsApp code sent" in the log; a wrong code 401; the review code signs in the
rider and Arun Kumar (DRIVER); a malformed phone 400. The log showed no sign-in on either number before the change.
`rido-sg` also allows `49.206.116.183` (SSH, 16 Oct).

**Deployed 1 Nov 2026:** API and admin at `96499af` (`824a1c1..96499af`): Parcel on Scooty and no truck in in-town
parcels (migration `20261018060000_scooty_parcel` applied on start), autos at the Tamil Nadu government fare and its
night fare (see "Government auto fare" in 6f). An 856 KB + 2.6 MB slim release (`releases/96499af`: the API's `dist/`,
`prisma/`, `src/generated/` and the seed's `plan-prices.ts` / `h3.util.ts`, and the admin's `apps/admin`, over the
running images; no package files or Dockerfiles had changed). Backup: `/opt/tamiltaxi/backups/20261101-96499af`
(database dump, compose files, Caddyfile, `.env`); rollback images `tamiltaxi-api:rollback-20261101-96499af` /
`tamiltaxi-admin:rollback-20261101-96499af` (tag them back to `:local`, then `up -d --no-build api admin`). Before
deploying, staging had no `CityFareRule` rows and no stored multiplier or night settings, so the built-in rates and
defaults apply. Checked live: `/health`, app-config and admin login 200; `GET /fares/rate-card` has Auto 5 + 25/km,
min ₹50, Auto Priority 6 + 30/km, min ₹60, Parcel on Auto min ₹55 and `autoNight` {1.5, 22, 5}; signed in as the
review rider, the Gandhipuram → Brookefields quote is Bike ₹35, Scooty ₹39, Auto ₹110, Auto Priority ₹132, Mini ₹132,
Sedan ₹158, SUV ₹210 (afternoon, so no night fare). No trips were booked. SSH needs `-o IdentitiesOnly=yes` when the
agent holds several keys ("Too many authentication failures"). `rido-sg` also allows `110.226.112.63` (SSH, 1 Nov).

**Deployed 1 Nov 2026 (second):** API and admin at `6e7fdc4` (`96499af..6e7fdc4`): missed rides, document expiry,
server health, admin levels, the full-width city page with Overview and Drivers, zone rules, Surge now, busy-zone
nudges and pickup-point meeting spots. Six migrations (`document_expiry`, `admin_levels`, `driver_city`, `zone_rules`,
`zone_nudges`, `zone_meeting_point`) applied on start. A 9 MB + 12 MB slim release (`releases/6e7fdc4`, built as on
1 Nov over the rollback images; no package files or Dockerfiles had changed). `docker-compose.yml` replaced (it was the
repo's `96499af` copy; adds `BACKUP_DIR`), `docker-compose.prod.yml` mounts `/opt/tamiltaxi/backups:/backups:ro`
into `api`, `.env` has `BACKUP_DIR=/backups`. The API runs as uid 100, so the backup **folders** are now 755 and
every backup **file** 600 (names, dates and sizes listable, contents only for `ubuntu`; no `setfacl` on the box):
`chmod 600` the files of each new backup. Backup: `/opt/tamiltaxi/backups/20261101-6e7fdc4` (database dump, compose
files, Caddyfile, `.env`); rollback images `tamiltaxi-api:rollback-20261101-6e7fdc4` /
`tamiltaxi-admin:rollback-20261101-6e7fdc4` (tag them back to `:local`, restore the backed-up compose files, then
`up -d --no-build api admin`). Checked live: `/health`, app-config, the service area and admin login 200;
`/admin/system` 401 without a token; signed in as the admin (OWNER): Server health lists 9 backups (newest
`20261101-6e7fdc4`), database 13 MB, 1 of 100 connections, push and Maps on; missed rides 1 of 3 in 7 days; city stats
with 5 zones; 0 documents expiring; 14 drivers without a home city (none had a trip to fill it from); the Dashboard,
Missed rides, Server health, Documents › Expiring soon, the city's Overview, Zones and Drivers tabs and All drivers
all 200 with their new content. Nothing was created or changed through the admin.

**Deployed 1 Nov 2026 (third):** API and admin at `56f879c` (`6e7fdc4..56f879c`): Team with staff and custom roles,
and the Zones tab layout fix. Migration `20261101230000_staff_roles` applied on start: the one support admin (Arun
Kumar) holds the Support role, the owner (`9000000001`, in `ADMIN_PHONES`) is a server owner. A 9 MB + 12 MB slim
release (`releases/56f879c`, no package files, Dockerfiles or compose changes). Backup:
`/opt/tamiltaxi/backups/20261101-56f879c` (files 600); rollback images `tamiltaxi-api:rollback-20261101-56f879c` /
`tamiltaxi-admin:rollback-20261101-56f879c`. Checked live: `/health`, app-config and admin login 200; signed in as the
owner, `/admin/me` OWNER, `/admin/team` lists both admins and the roles Support (1) and City admin (0); the Dashboard,
Team › Staff and Roles, the city's Zones tab, Missed rides and Server health 200. Nothing was changed through the admin.

**Deployed 1 Nov 2026 (fourth):** admin only at `2fb594b` (`56f879c..2fb594b`): the searchable city picker in Team.
A 12 MB slim release (`releases/2fb594b`); backup `/opt/tamiltaxi/backups/20261101-2fb594b`; rollback image
`tamiltaxi-admin:rollback-20261101-2fb594b` (tag it back to `:local`, then `up -d --no-build admin`). Checked live:
admin login, Team › Staff and Roles and the Dashboard 200; the Team page's script has the new picker.

**Test data cleared 2 Nov 2026** (before the Play production launch, at the owner's request: everything on the server
was test data). Deleted: every trip (with its cancellations, dues, SOS and safety events), support ticket, reminder,
announcement, campaign, audit-log row, admin note and learned travel speed (`HexStat`), and every rider and driver
account (37, the 3 deleted-account tombstones included) with their KYC rows, subscriptions, devices, contacts and saved
places. Kept: the 3 admin accounts (the owner's driver profile too, its rides and rating reset to 0 and 5) and all
config: cities, zones, fare and pricing rows, plans, settings, staff roles, seed places and the splash and banner
promos. Redis: the drivers' online-time and earnings counters, the demand snapshot and the cached access and block
flags were removed; the Maps caches and usage counters stay. Backup: `/opt/tamiltaxi/backups/20261102-before-wipe`
(`database.dump`, `redis-keys.txt`; restore with `pg_restore --clean`). Checked live: `/health`, app-config, the rate
card and admin login 200, and with an owner token the Dashboard stats, drivers, approvals, trips, riders, tickets,
missed rides, heatmap, cities and search all 200 and empty. Signed-in testers get "Your account no longer exists.
Please sign in again." and sign up afresh. The removed drivers' uploaded files are still in the bucket (the instance
role can't delete, see below). **From the production launch on, this server holds real riders and drivers:** don't
seed test drivers or demo data here, or book test trips with `book_test_trip.py`, without the owner's say-so.

**Deployed 2 Nov 2026:** admin only at `d1aadde` (`2fb594b..d1aadde`, no API change): zones coloured by kind with
solid edges, the service area as a slate edge on the Zones tab, heatmap and live map, and the heatmap legend fix. A
12 MB slim release (`releases/d1aadde`); backup `/opt/tamiltaxi/backups/20261102-d1aadde`; rollback image
`tamiltaxi-admin:rollback-20261102-d1aadde`. SSH needed this machine's new IP added to `rido-sg`. Checked live:
signed in as the owner, Heatmap, the city's Zones and Service area tabs, Live map and the Dashboard 200; the
heatmap's script has the new legend. Nothing was changed through the admin.

**Deployed 2 Nov 2026 (second):** admin only at `106f5b3` (`d1aadde..106f5b3`): the Zones tab list grew with the page
beside a sticky map (replaced the same day, the owner wants only the list to scroll). Backup
`/opt/tamiltaxi/backups/20261102-106f5b3`; rollback image `tamiltaxi-admin:rollback-20261102-106f5b3`. Admin healthy
at `106f5b3`.

**Deployed 2 Nov 2026 (third):** admin only at `8b0f6c8` (`106f5b3..8b0f6c8`): the zone list left of the map,
scrolling on its own. Backup `/opt/tamiltaxi/backups/20261102-8b0f6c8`; rollback image
`tamiltaxi-admin:rollback-20261102-8b0f6c8`. Checked live: signed in as the owner, the city's Zones and Service area
tabs, Heatmap and the Dashboard 200; the Zones page has the new layout. Nothing was changed through the admin.

**Deployed 3 Nov 2026:** API and admin at `24340fe` (`8b0f6c8..24340fe` admin, `56f879c..24340fe` API): city
boundaries (`City.placeId` and the boundary layer, which shows once the admin is built with a Map ID). Migration
`20261102120000_city_place_id` applied on start; Coimbatore and Tiruppur got their place IDs at start-up. The new
`docker-compose.yml` (admin build arg `GOOGLE_MAP_ID`) copied to `/opt/tamiltaxi`. A 9.4 MB + 12 MB slim release
(`releases/24340fe`); backup `/opt/tamiltaxi/backups/20261103-24340fe`; rollback images
`tamiltaxi-api:rollback-20261103-24340fe` / `tamiltaxi-admin:rollback-20261103-24340fe`. SSH needed this machine's
new IP added to `rido-sg`. Checked live: `/health` 200; signed in as the owner, `/admin/cities` returns both place IDs;
the city's Zones and Service area tabs, Heatmap, Live map, Travel speeds and the Dashboard 200. Nothing was changed
through the admin.

**Deployed 3 Nov 2026 (second):** admin only at `52f4be2` (`24340fe..52f4be2`): built with the Map ID, so the maps use
the Cloud style `tamiltaxi-ui-map-layer` and outline each city (checked first in a local build against the staging API:
the grey style and Coimbatore's boundary on the Zones tab); automatic fits stop at zoom 14. `GOOGLE_MAP_ID` added to
`/opt/tamiltaxi/.env` for full rebuilds. Backup `/opt/tamiltaxi/backups/20261103-52f4be2`; rollback image
`tamiltaxi-admin:rollback-20261103-52f4be2` (the build without the Map ID). Admin healthy at `52f4be2`; the owner
tests the pages.

**Deployed 3 Nov 2026 (third):** admin only at `e3a2cfe` (`52f4be2..e3a2cfe`): the city boundary is a line only (its
white fill washed the map out). The map's look itself is the Cloud style, set in Google Cloud (Google's default since
the owner asked for the Google Maps look). Backup `/opt/tamiltaxi/backups/20261103-e3a2cfe`; rollback image
`tamiltaxi-admin:rollback-20261103-e3a2cfe`. Admin healthy at `e3a2cfe`.

**Deployed 3 Nov 2026 (fourth):** admin only at `78b18a3` (`e3a2cfe..78b18a3`): the Places switch, built with the
second Map ID (`tamiltaxi-admin-no-places`, style `tamiltaxi-ui-map-no-places`; checked first on a test page: no
places, Locality layer available). `GOOGLE_MAP_ID_NO_PLACES` added to `/opt/tamiltaxi/.env` and the new
`docker-compose.yml` copied there. Backup `/opt/tamiltaxi/backups/20261103-78b18a3`; rollback image
`tamiltaxi-admin:rollback-20261103-78b18a3`. Admin healthy at `78b18a3`.

**Deployed 3 Nov 2026 (fifth):** admin only at `8b0a9b8` (`78b18a3..8b0a9b8`): full screen on the Zones and Service
area tabs keeps the zone list / form and the save card (checked first in a local build against the staging API).
Backup `/opt/tamiltaxi/backups/20261103-8b0a9b8`; rollback image `tamiltaxi-admin:rollback-20261103-8b0a9b8`. Admin
healthy at `8b0a9b8`.

**Deployed 3 Nov 2026 (sixth):** API and admin at `9fef08c` (`24340fe..9fef08c` API, `8b0a9b8..9fef08c` admin): the
identity check by hand, every profile photo under admin approval, the daily selfie passing when Didit is down.
Migration `20261103120000_manual_identity` applied on start. Backup `/opt/tamiltaxi/backups/20261103-9fef08c`;
rollback images `tamiltaxi-api:rollback-20261103-9fef08c` / `tamiltaxi-admin:rollback-20261103-9fef08c`. Checked
live: `/health` 200; signed in as the owner, `/admin/settings` has `manualIdentityCheck` (off), Approvals 200, the
admin's Settings, Documents and Approvals pages 200. No setting was changed.

**Deployed 3 Nov 2026 (seventh):** API and admin at `3dd117c` (`9fef08c..3dd117c`): the profile photo replaces the
selfie in the check by hand, the admin Review dialog (fixes "Unknown document" for the licence and Aadhaar), driver
pushes only for a rejection or the final approval. No migration. Backup `/opt/tamiltaxi/backups/20261103-3dd117c`;
rollback images `tamiltaxi-api:rollback-20261103-3dd117c` / `tamiltaxi-admin:rollback-20261103-3dd117c`. Checked
first in a local admin build against the staging API (the Review dialog on a driver with five uploads; nothing was
reviewed). API and admin healthy at `3dd117c`.

**Deployed 4 Nov 2026:** server settings only (code still `3dd117c`): the API and admin on the domain. GoDaddy DNS
(the domain's nameservers; Vercel's DNS for the domain is not used) has A records `api` and `admin` → `65.0.233.253`.
`/opt/tamiltaxi/.env` now has `API_HOST=api.tamiltaxi.co.in, api.65-0-233-253.sslip.io`,
`ADMIN_HOST=admin.tamiltaxi.co.in, admin.65-0-233-253.sslip.io` (Caddy serves every name in the list) and
`SHARE_BASE_URL=https://admin.tamiltaxi.co.in`; backup `/opt/tamiltaxi/.env.bak-202611040535`. Caddy and the API were
recreated (`up -d --no-build`); Let's Encrypt issued both certificates at once. Checked: `/health` 200 and Socket.IO on
both API names, admin `/login` 200 on both admin names. **Keep the sslip.io API name** in `API_HOST` until no one runs
an app older than 0.1.2: 0.1.1 is built with `https://api.65-0-233-253.sslip.io/v1`. (Didit, and its webhook, were
removed later the same day.)

**Deployed 4 Nov 2026 (second):** API and admin at `e28e30a` (`3dd117c..e28e30a`): Didit removed (identities by hand
only, no daily selfie, no rider Verified badge), the admin Heatmap fix for cities at different hex sizes (Tiruppur is
res 9: "Something went wrong" since it was added), and the driver map's `zones`. Migration
`20261104120000_remove_didit` applied on start. Backup `/opt/tamiltaxi/backups/20261104-e28e30a` (database dump, compose
files, Caddyfile, `.env`); rollback images `tamiltaxi-api:rollback-20261104-3dd117c` /
`tamiltaxi-admin:rollback-20261104-3dd117c`. The `DIDIT_*` lines were removed from `/opt/tamiltaxi/.env`. Checked:
`/health` 200 on both API names; `/kyc/me` `isEnabled: false`, `/kyc/session` and the Didit webhook 404; app-config
without the selfie switch; `/demand/hotspots` lists the 7 live zones; `IdentityVerification` gone, the two settings
rows deleted, no rider left verified, the 3 approved drivers still approved; the Heatmap loads on
`admin.tamiltaxi.co.in` with the city boundary.

**Deployed 4 Nov 2026 (third):** API only at `9ac9221` (`e28e30a..9ac9221`): a blocked or deleted account's session
gets 401 `ACCOUNT_BLOCKED` (was 403), so the apps sign out. No migration. Backup `/opt/tamiltaxi/backups/20261104-9ac9221`
(database dump, compose files, Caddyfile, `.env`); rollback image `tamiltaxi-api:rollback-20261104-e28e30a`. Checked:
API healthy, `/health` 200 inside and on `api.tamiltaxi.co.in`.

**Deployed 4 Nov 2026 (fourth):** API only at `6fcc5bc` (`9ac9221..6fcc5bc`): the driver map is cut to the driver's
home city. No migration. Backup `/opt/tamiltaxi/backups/20261104-6fcc5bc`; rollback image
`tamiltaxi-api:rollback-20261104-9ac9221`. Checked: API healthy; `/demand/hotspots` without a token lists the 4 live
zones of Coimbatore and Tiruppur, with `?cityId=coimbatore` only Coimbatore's 3.

**Deployed 4 Nov 2026 (fifth):** API and admin at `cf87969` (`6fcc5bc..cf87969` API, `e28e30a..cf87969` admin): zones
may use finer hexagons than their city (to res 10), the zone editor's Hexagon size. No migration. Admin built with
the Map IDs from `apps/admin/.env.local`. Backup `/opt/tamiltaxi/backups/20261104-cf87969`; rollback images
`tamiltaxi-api:rollback-20261104-6fcc5bc` / `tamiltaxi-admin:rollback-20261104-e28e30a`. Checked: API and admin
healthy, `/health` 200 on both API names, admin `/login` 200, `/demand/hotspots` still lists the 4 live zones with
their outlines. The zone editor itself the owner checks by hand.

**Deployed 5 Nov 2026:** API at `e5f3f14` (`cf87969..e5f3f14`; admin unchanged): live surge guarded against fake
demand (see "Demand zones and surge" in the H3 plan). No migration. Backup `/opt/tamiltaxi/backups/20261105-e5f3f14`;
rollback image `tamiltaxi-api:rollback-20261105-cf87969`. SSH from `110.226.112.119` allowed in `rido-sg`. Checked: API
healthy, `/health` 200 on both API names, `/v1/demand` and `/v1/demand/hotspots` 200, admin `/login` 200, no errors
in the API log. No test bookings on the server; `h3:seen:*` fills from the next driver fix.

**Deployed 5 Nov 2026 (second):** API and admin at `320e1df` (`e5f3f14..320e1df` API, `cf87969..320e1df` admin):
outstation round trips priced by time (see "Outstation" in 6g) and the admin's "Waiting ₹/hour". No migration; no
city had its own outstation rates and no outstation trip was open. Backup `/opt/tamiltaxi/backups/20261105-320e1df`;
rollback images `tamiltaxi-api:rollback-20261105-e5f3f14` / `tamiltaxi-admin:rollback-20261105-cf87969`. Checked:
both healthy, `/health` 200 on both API names, admin `/login` 200, `GET /v1/fares/rates` lists `waitPerHour`
90 / 100 / 130, no errors in the API log.

**Deployed 9 Nov 2026:** API and admin at `3896d94` (`320e1df..3896d94`): "Last location" with its time on the admin
user and driver pages (`driver:lastfix`, `rider:lastpin` in the Redis keys). No migration, no dependency change, so a
slim release (`releases/3896d94`, 3.7 MB: the API's `dist`, `prisma`, `src/generated` and the admin's `/app/apps/admin`
over the running images); the full image upload had been cut off before `docker load` and changed nothing. Backup
`/opt/tamiltaxi/backups/20261109-3896d94` (database dump, compose files, Caddyfile, `.env`); rollback images
`tamiltaxi-api:rollback-20261109-320e1df` / `tamiltaxi-admin:rollback-20261109-320e1df`. SSH from `110.226.113.34`
allowed in `rido-sg` for the deploy, then removed. Checked: both healthy, `/health` 200 on both API names, admin
`/login` 200, `/v1/drivers/nearby` and `/v1/admin/users/:id` 401 without a token, no errors in the API log. No driver
was online, so the location keys fill from the next driver fix or rider map refresh.

**Deployed 9 Nov 2026 (second):** API and admin at `d3db661` (`3896d94..d3db661`): driver and rider pages kept apart
(see "Driver and rider pages kept apart" in 6b). No migration; slim release `releases/d3db661` (3.7 MB) over the
running images. Backup `/opt/tamiltaxi/backups/20261109-d3db661`; rollback images
`tamiltaxi-api:rollback-20261109-3896d94` / `tamiltaxi-admin:rollback-20261109-3896d94`. SSH from `110.226.113.34`
allowed for the deploy, then removed. Checked: both healthy, `/health` 200 on both API names, admin `/login` 200,
`/v1/admin/passengers` and `/v1/admin/users/:id/activity?side=rider` 401 without a token, no errors in either log.

**Deployed 9 Nov 2026 (third):** API and admin at `619c322` (`d3db661..619c322`): the Engage hub, reminder messages
picked at random, no reminder for a trip that can't be booked, WhatsApp welcome messages on domain events (see 6k, 6l
and "Sidebar" in 6b). Migrations `20261109120000_welcome_messages` and `20261109140000_reminder_messages` applied at
start (three ReminderMessage rows: the texts sent so far); the welcomes stay off until their WATX templates are
approved. Slim release `releases/619c322` (3.9 MB) over the running images, with the one new package added by hand:
besides `dist`, `prisma`, `src/generated` and `apps/api/package.json`, the overlay copies
`apps/api/node_modules/@nestjs/event-emitter` and `node_modules/eventemitter2` (the only lockfile change), checked to
load inside the image before the switch. Backup `/opt/tamiltaxi/backups/20261109-619c322`; rollback images
`tamiltaxi-api:rollback-20261109-d3db661` / `tamiltaxi-admin:rollback-20261109-d3db661`. SSH from `110.226.113.34`
allowed for the deploy, then removed. Checked: both healthy, `/health` 200 on both API names, admin `/login` 200,
`/v1/admin/reminder-messages` and `/v1/admin/welcome-messages` 401 without a token, `/automations` redirects to
`/engage/automations`, no errors in either log.

**Deployed 10 Nov 2026:** API at `cd32cf6` (`619c322..cd32cf6`; admin unchanged at `619c322`): meter trips from the
driver app (`POST /drivers/me/meter-trips`) counted in driver earnings, see "Meter" in 7c8. Migration
`20261110120000_meter_trips` (table `MeterTrip`) applied at start. Slim release `releases/766efb9` (950 KB: `dist`,
`prisma`, `src/generated` and `apps/api/package.json` over the running image; no package changes). Backup
`/opt/tamiltaxi/backups/20261110-766efb9`; rollback image `tamiltaxi-api:rollback-20261110-619c322`. SSH from
`110.226.113.34` allowed for the deploy, then removed. Checked: API healthy, `/health` 200 on both API names, the new
endpoint and earnings 401 without a token, admin `/login` 200, `MeterTrip` empty, no errors in the log.

**Deployed 10 Nov 2026 (second):** API at `92ab7ee` (`cd32cf6..92ab7ee`; admin unchanged): drivers choose their city at
sign-up (`cityId` on `POST /drivers` and `PATCH /drivers/me`), needed by the next driver app. No migration. Slim
release `releases/9f97a4e`; backup `/opt/tamiltaxi/backups/20261110-9f97a4e`; rollback image
`tamiltaxi-api:rollback-20261110-cd32cf6`. SSH from `110.226.113.34` allowed, then removed. Checked: API healthy,
`/health` 200 on both API names, `POST /drivers` 401 without a token, `/cities` serves 3 cities, admin `/login` 200, no
errors in the log.

**Deployed 10 Nov 2026 (third):** API at `059559b` (`92ab7ee..059559b`; admin unchanged): place search kept to the
rider's city, zone pushes only to drivers near the zone, JSON bodies up to 512 KB (see "Search places", "Busy-zone
nudges" and "Admin API"). No migration. Slim release `releases/059559b` (978 KB); backup
`/opt/tamiltaxi/backups/20261110-059559b` (the Caddyfile is at `caddy/Caddyfile`); rollback image
`tamiltaxi-api:rollback-20261110-92ab7ee`. SSH from `110.226.113.34` allowed, then removed (the key needs
`-o IdentitiesOnly=yes` when ssh-agent holds several keys). Checked: API healthy, `/health` 200 on both API names, admin
`/login` 200, autocomplete 401 without a token, a 20,000-hex `PUT /admin/cities/:id/service-cells` reaches the auth
check (401) through Caddy, no errors in the log. **Chennai zones:** the owner added the city (1,401 hexes, res 8)
during the deploy; `seed:zones chennai` (copied into the container, dry run first) added 100 zones: 63 pickup points
and 37 demand areas, no surge or no-service. Checked: `/cities/chennai/service-area` serves all 100, a point at
Chennai Central is in Chennai with multiplier 1, the driver map for Chennai is 134 KB (51 KB gzipped, see SD-26).

**Deployed 10 Nov 2026 (fourth):** admin only at `2a830e6` (`619c322..2a830e6`): the Zones tab's search and map ↔ list
(see "Zones tab: search and map ↔ list" in 6b). Built locally with `apps/admin/.env.local`; its browser key and both
Map IDs checked against the running bundle by hash first (they match the root `.env` key). Slim release
`releases/2a830e6` (2.9 MB: the standalone `apps/admin` with `.next/static` and `public`, over the running image's
`node_modules`; no package changes); backup `/opt/tamiltaxi/backups/20261110-2a830e6`; rollback image
`tamiltaxi-admin:rollback-20261110-619c322`. SSH from `110.226.113.34` allowed, then removed. Checked: admin healthy,
`/login` 200, the Zones page redirects to sign-in when signed out, the new chunk (with "Search zones") is served,
API `/health` 200, no errors in the log.

**Deployed 10 Nov 2026 (fifth):** admin only at `292f6bf` (`2a830e6..292f6bf`): a map label scrolls the zone list in
the map's full screen too. Same slim release as the fourth (`releases/292f6bf`, 2.9 MB; keys checked by hash); backup
`/opt/tamiltaxi/backups/20261110-292f6bf`; rollback image `tamiltaxi-admin:rollback-20261110-2a830e6`. SSH from
`110.226.113.34` allowed, then removed. Checked: admin healthy, `/login` 200, the fixed chunk is served, API `/health`
200, no errors in the log.

**Deployed 12 Nov 2026:** API and admin at `b897034` (API `059559b..b897034`, admin `292f6bf..b897034`): Riders
lists signed-up riders only, with a Sign-up filter for unfinished sign-ups and deleted accounts, and the Dashboard's
Riders count matches (see "Driver and rider pages kept apart" in 6b). No migration; the only package change was the
`seed:zones` script line. Slim release `releases/b897034` (3.9 MB: the API's `dist`, `prisma`, `src/generated` and
`package.json`, and the standalone admin with `.next/static` and `public`, each over the running image); the admin
bundle's browser key and Map IDs checked by hash (same as the 10 Nov builds). Backup
`/opt/tamiltaxi/backups/20261112-b897034`; rollback images `tamiltaxi-api:rollback-20261112-059559b` /
`tamiltaxi-admin:rollback-20261112-292f6bf`. SSH from `110.226.113.77` allowed, then removed. Checked: both healthy,
`/health` 200 on both API names, admin `/login` 200, `GET /v1/admin/passengers?signup=unfinished` 401 without a token,
the Riders page redirects to sign-in when signed out, the new filter is in the served build, no errors in either log.

**Deployed 12 Nov 2026 (second):** API and admin at `5ec22ea` (`b897034..5ec22ea`): `GET /places/popular` (see "Popular
places for new riders" in 6g) and the admin's picture sizes on Engage › In-app (see 6j). No migration or package
change. Slim release `releases/5ec22ea` (3.9 MB, as the first 12 Nov deploy); admin keys checked by hash. Backup
`/opt/tamiltaxi/backups/20261112-5ec22ea`; rollback images `tamiltaxi-api:rollback-20261112b-b897034` /
`tamiltaxi-admin:rollback-20261112b-b897034`. SSH from `110.226.113.77` allowed, then removed. Checked: both healthy,
`/health` 200 on both API names, admin `/login` 200, In-app redirects to sign-in when signed out, `GET
/v1/places/popular` serves Coimbatore's pickup points. **Coimbatore zones:** `seed:zones coimbatore` (the file with
`d252fd4`'s airport name copied into the container, dry run first) added 25 pickup points; "Airport" stays the
owner's surge zone. Popular places at the city centre are then Brookefields Mall, Ganga Hospital, Gandhipuram,
Mettupalayam Road bus stand, Omni bus stand and VOC Park.

**Deployed 14 Nov 2026:** API and admin at `63888a0` (`5ec22ea..63888a0`), before the rider 0.1.3 and driver 0.1.4
uploads: no driver plans (the `subscriptions` module, admin pages and settings, see 6a), no Auto Priority (see 6f), the
drop search lists other towns and place search answers from one letter (see "Search places" in the Google Maps table).
Migrations `20261113180000_remove_driver_plans` (drops `Plan`, `Subscription`, `Payment` and the plan settings) and
`20261113190000_remove_auto_priority` applied at start. No package change (the API Dockerfile only stopped copying the
plan prices for the seed). Slim release `releases/63888a0` (the API's `dist`, `prisma`, `src/generated` and
`package.json`, and the standalone admin with `.next/static` and `public`, each over the running image; the Prisma
client regenerated first); the admin bundle's browser key checked by hash against the live one and both Map IDs
present. Backup `/opt/tamiltaxi/backups/20261114-63888a0` (database dump with 34 tables' data, compose files,
Caddyfile, `.env`); rollback images `tamiltaxi-api:rollback-20261114-5ec22ea` / `tamiltaxi-admin:rollback-20261114-5ec22ea`
(tag them back to `:local`, then `up -d --no-build api admin`; the plan tables come back only from the dump). SSH from
this laptop's IP allowed, then removed. Checked: both healthy, `/health` 200 on both API names, admin `/login` 200,
`/places/autocomplete` 401 without a token, `/places/popular` 200, `/subscriptions/me` 404, no plan tables left,
`VehicleKind` without `AUTO_PRIORITY`, every trip kept, no errors in either log.

**Deployed 3 Dec 2026:** API and admin at `62f7136` (`63888a0..62f7136`): login codes by SMS through StartMessaging
(see "Login codes by SMS" in 6), WATX and the WhatsApp welcome messages removed (see 6l). Migration
`20261203120000_remove_welcome_messages` applied at start (`WelcomeMessage` was empty and no `welcome*` setting had
been saved). `/opt/tamiltaxi/.env`: `STARTMESSAGING_API_KEY` added (value in the git-ignored `credentials.local.md`),
`WATX_API_KEY` removed; `OTP_DEV_MODE` stays true, so the SMS code and `DEV_OTP_CODE` both sign in. The new
`docker-compose.yml` copied up (passes `STARTMESSAGING_API_KEY`, no WATX variables; the server's copy matched
`63888a0` before). Slim release `releases/62f7136` (the API's `dist`, `prisma`, `src/generated` and `package.json`,
and the standalone admin with `.next/static` and `public`, each over the running image; no package change); the
admin bundle's browser key checked by hash against the live one and both Map IDs present. Backup
`/opt/tamiltaxi/backups/20261203-62f7136` (database dump, compose files, Caddyfile, `.env`); rollback images
`tamiltaxi-api:rollback-20261203-63888a0` / `tamiltaxi-admin:rollback-20261203-63888a0` (tag them back to `:local`,
restore `WATX_API_KEY` in `.env`, then `up -d --no-build api admin`; the empty welcome table comes back only from the
dump). SSH from this laptop's IP allowed, then removed. Checked: both healthy, `/health` 200 on both API names, admin
`/login` 200, `/admin/welcome-messages` 404, no `WelcomeMessage` table, every trip and user kept, and
`POST /auth/otp` for the owner's test number sent an SMS that StartMessaging reports delivered.

**Deployed 6 Dec 2026:** API and admin at `07a733d` (`62f7136..07a733d`): admin panel sign-in by email and password
(see "Admin sign-in" in 6b). Migration `20261206090000_admin_email_login` applied at start (new empty `AdminLogin`
table). Slim release `releases/07a733d` (the API's `dist`, `prisma`, `src/generated`, `package.json` and the new
`src/core/auth/password.ts` that `admin:login` imports, and the standalone admin, each over the running image; the
admin only dropped the `input-otp` package, so the old image's `node_modules` serve); the admin bundle's browser key
matched the live one by hash; `docker-compose.yml` unchanged (same hash). Backup `/opt/tamiltaxi/backups/20261206-07a733d`
(database dump, compose files, Caddyfile, `.env`); rollback images `tamiltaxi-api:rollback-20261206-62f7136` /
`tamiltaxi-admin:rollback-20261206-62f7136` (tag them back to `:local`, then `up -d --no-build api admin`; the
`AdminLogin` table can stay, the old code ignores it). `DEPLOYED_REVISION` on the server was still `cf87969` (not
updated by the slim deploys since); now `07a733d`. The owner's sign-in set with `admin:login` on `9000000001` (email in
the git-ignored `credentials.local.md`); the Support admin has none yet (Team › Staff › Sign-in). SSH from this
laptop's IP allowed, then removed. Checked: both healthy, `/health` 200 on both API names, admin `/login` 200 with the
email form, `POST /auth/verify` with `app: admin` 400, a wrong password 401, the owner's sign-in 200 with an OWNER
token (no password hash in the answer), `GET /admin/me` and `GET /admin/team` show the sign-in emails; users and
trips kept.

**Deployed 7 Dec 2026:** API only at `2b1a21e` (`07a733d..2b1a21e`): quiet drivers go offline (job
`drivers.quiet-sweep`) and going online needs a service area within the widest search radius (`403
OUTSIDE_SERVICE_AREA`), see "Quiet drivers" in 6. Before it, Drivers › Online now listed a driver whose last GPS fix
was 3,101 minutes old (no `driver:alive`), beside two live ones. No migration, no package change: slim release
`releases/2b1a21e` (the API's `dist`, built with `nest build`, over the running image); the admin stays at `07a733d`.
Backup `/opt/tamiltaxi/backups/20261207-2b1a21e` (database dump, compose files, `.env`); rollback image
`tamiltaxi-api:rollback-20261207-07a733d` (tag it back to `:local`, then `up -d --no-build api`). `DEPLOYED_REVISION`
now `2b1a21e`. SSH from this laptop's IP allowed, then removed. Checked: API healthy, `/health` 200 on both API names,
admin `/login` 200; the first sweep (a minute after start) logged "Took 1 quiet driver(s) offline", that driver got the
`driver:quiet` mark, and the online count went from 3 to 2, the two drivers sending GPS; no errors in the logs.

**Deployed 7 Dec 2026 (second):** API and admin at `2c54ad0` (`2b1a21e..2c54ad0` API, `07a733d..2c54ad0` admin):
resolving a support ticket can send the user a message (see "Support replies" in 6). Migration
`20261207090000_support_ticket_reply` applied at start (new empty column `SupportTicket.reply`). No package, Dockerfile
or compose change: slim release `releases/2c54ad0` (the API's `dist`, `prisma` and `src/generated`, and the standalone
admin, each over the running image); the admin bundle's browser key matched the live one by hash. Backup
`/opt/tamiltaxi/backups/20261207-2c54ad0` (database dump, compose files, Caddyfile, `.env`); rollback images
`tamiltaxi-api:rollback-20261207-2b1a21e` / `tamiltaxi-admin:rollback-20261207-07a733d` (tag them back to `:local`,
then `up -d --no-build api admin`; the `reply` column can stay, the old code ignores it). `DEPLOYED_REVISION` now
`2c54ad0`. SSH from this laptop's IP allowed, then removed. Checked: both healthy, `/health` 200 on both API names,
admin `/login` 200, `PATCH /admin/tickets/:id` without a token 401, the `reply` column present, the 10 resolved
tickets, users and trips kept, no errors in the logs.

**Deployed 7 Dec 2026 (third):** API and admin at `c02bea0` (`2c54ad0..c02bea0`): the admin Live map redesign (full
width, the city picker moves the map, a summary card and tabs) and riders with the app open lately on it
(`GET /admin/live/riders`, Redis `riders:seen`), see "Live" under Pages in 6b. No migration, package, Dockerfile or
compose change: slim release `releases/c02bea0` (3.3 MB: the API's `dist` and the standalone admin, each over the
running image); the admin bundle's browser key matched the live one by hash. Backup
`/opt/tamiltaxi/backups/20261207-c02bea0` (database dump, compose files, Caddyfile, `.env`); rollback images
`tamiltaxi-api:rollback-20261207-2c54ad0` / `tamiltaxi-admin:rollback-20261207-2c54ad0` (tag them back to `:local`,
then `up -d --no-build api admin`; `riders:seen` can stay, the old code ignores it). `riders:seen` was backfilled
once from the `rider:lastpin` keys written in the last 24 h (35 pins, 1 rider within the day) so the map didn't start
empty. `DEPLOYED_REVISION` now `c02bea0`. SSH from this laptop's IP allowed, then removed. Checked: both healthy,
`/health` 200 on both API names, admin `/login` 200, `GET /admin/live/riders` without a token 401, no errors in the
logs.

**Deployed 7 Dec 2026 (fourth):** admin only at `5d0e4cd` (`c02bea0..5d0e4cd`): the Heatmap at full width with a city
picker that moves the map and counts only that city (see "Heatmap" in 6b); the API stays at `c02bea0`. No package,
Dockerfile or compose change and nothing in the database: slim release `releases/5d0e4cd` (2.7 MB, the standalone
admin over the running image); the admin bundle's browser key matched the live one by hash. Backup
`/opt/tamiltaxi/backups/20261207-5d0e4cd` (compose files, Caddyfile, `.env`; no database dump, the admin keeps no
data); rollback image `tamiltaxi-admin:rollback-20261207-c02bea0` (tag it back to `:local`, then `up -d --no-build
admin`). `DEPLOYED_REVISION` now `5d0e4cd (admin), c02bea0 (api)`. SSH from this laptop's IP allowed, then removed.
Checked: admin healthy, `/login` 200, `/heatmap` 307 to sign-in when signed out, API `/health` 200, no errors in the
admin log.

**Deployed 7 Dec 2026 (fifth):** admin only at `6778f14` (`5d0e4cd..6778f14`): the Live map's city picker filters
too (dots, counts and lists of the picked city only), see "Live" under Pages in 6b. Same slim admin release as the
fourth (`releases/6778f14`, 2.7 MB; browser key matched by hash). Backup `/opt/tamiltaxi/backups/20261207-6778f14`
(compose files, Caddyfile, `.env`); rollback image `tamiltaxi-admin:rollback-20261207-5d0e4cd`. `DEPLOYED_REVISION`
now `6778f14 (admin), c02bea0 (api)`. SSH from this laptop's IP allowed, then removed. Checked: admin healthy,
`/login` 200, `/live` 307 to sign-in when signed out, API `/health` 200, no errors in the admin log.

**Deployed 9 Dec 2026:** API only at `b09d890` (`c02bea0..b09d890`): login codes on WhatsApp through WATX again, SMS
through StartMessaging as the backup (see "Login codes on WhatsApp, SMS as the backup" in 6), and sign-ins in the
apps last a year (`JWT_EXPIRES_IN`). No migration, package or Dockerfile change: slim release `releases/b09d890` (the
API's `dist`, 0.6 MB, over the running image). `/opt/tamiltaxi/.env`: `WATX_API_KEY` added back (value in the
git-ignored `credentials.local.md`), `JWT_EXPIRES_IN` 30d → 365d; `STARTMESSAGING_API_KEY` kept for the backup;
`OTP_DEV_MODE` stays true. The new `docker-compose.yml` copied up (passes `WATX_API_KEY` and the template names; the
server's copy matched `f986330`). Backup `/opt/tamiltaxi/backups/20261209-b09d890` (database dump, compose files,
Caddyfile, `.env`; files 600); rollback image `tamiltaxi-api:rollback-20261209-c02bea0` (tag it back to `:local`,
put `JWT_EXPIRES_IN=30d` back if wanted, then `up -d --no-build api`; tokens signed for a year stay valid until
their own expiry either way). `DEPLOYED_REVISION` now `6778f14 (admin), b09d890 (api)`. SSH from this laptop's IP
allowed, then removed. Checked: API healthy, `/health` 200 on both API names, admin `/login` 200, `POST /auth/otp`
with an unknown `app` 400; a Play review number signed in (no message sent) and got a token for 365 days; no errors in
the logs. A WATX probe with a malformed number (`+9100`) got 402 (on 15 Oct the same probe got Meta's refusal), but
the owner's real rider sign-in right after went out on WhatsApp with no error (08:00 IST) and was verified 3 s
later, so WATX works; the 402 is how WATX answers a number it can't send to. StartMessaging's balance was ₹0.00, so
the SMS backup fails until it is topped up.

**Deployed 11 Dec 2026:** API and admin at `1210272` (`b09d890..1210272` API, `6778f14..1210272` admin): the admin
trip page's Who got this ride and Drivers near the pickup with Offer this ride ("Dispatch log and offers by hand" in
6), the SOS page's live link and Handed to… records (6d), and `GET /cities` oldest first. Migrations
`20261211120000_dispatch_log` and `20261211120100_sos_handoffs` applied at start (new empty tables `TripOffer`,
`TripSearch`, `SosHandoff`). No package, Dockerfile or compose change (the server's `docker-compose.yml` matched the
repo): slim release `releases/1210272` (3.9 MB: the API's `dist`, `prisma` and `src/generated`, and the standalone
admin, each over the running image); the admin bundle's browser key matched the live one by hash. Backup
`/opt/tamiltaxi/backups/20261211-1210272` (database dump, compose files, Caddyfile, `.env`; files 600); rollback
images `tamiltaxi-api:rollback-20261211-b09d890` / `tamiltaxi-admin:rollback-20261211-6778f14` (tag them back to
`:local`, then `up -d --no-build api admin`; the new tables can stay, the old code ignores them). `DEPLOYED_REVISION`
now `1210272`. SSH from this laptop's IP allowed, then removed. Checked: both healthy, `/health` 200 on both API
names, admin `/login` 200 and `/safety` 307 to sign-in when signed out, `GET /admin/trips/:id/dispatch`,
`GET …/nearby-drivers`, `POST …/offer` and `POST /admin/sos/:id/handoffs` 401 without a token, the four routes mapped,
45 trips and 105 users as before, no errors in the logs. No trips were booked.

**Deployed 12 Dec 2026:** API only at `466a028` (`1210272..466a028`; admin unchanged): sign-ins at a launch rush
(the pause on wrong codes needs more than 50 wrong codes in 10 min that are also over half of all codes checked;
per-IP sign-in limits 50 code requests and 100 checks per 15 min; see the Redis keys table). No migration, package,
Dockerfile or compose change: slim release `releases/466a028` (the API's `dist`, 0.6 MB, over the running image).
Backup `/opt/tamiltaxi/backups/20261212-466a028` (database dump, compose files, Caddyfile, `.env`; files 600);
rollback image `tamiltaxi-api:rollback-20261212-1210272` (tag it back to `:local`, then `up -d --no-build api`).
`DEPLOYED_REVISION` now `466a028`. SSH from this laptop's IP allowed, then removed. Checked: API healthy, `/health`
200 on both API names, admin `/login` 200, `POST /auth/otp` with an unknown `app` 400, users and trips kept, no
errors in the logs. No sign-in code was sent and no trips were booked.

**Moved to a new AWS account (12 Dec 2026):** blue-green, API at `466a028` and admin at `1210272` (unchanged). The
server was rebuilt in account `025540956707` (the old account was shared with other projects) and got
the same images, `.env` (with `S3_BUCKET` and `BACKUP_BUCKET` set to the new buckets), Caddy's certificates and the
old SSH host keys (so `known_hosts` still matches), and the KYC files (156) were copied to the new bucket. At the
switch the old API, admin and Caddy were stopped, a final database dump was restored (all 34 tables matched row for
row: 108 users, 48 trips, 34 drivers, 63 migrations) and a final Redis snapshot loaded (527 keys, then AOF), and the
Elastic IP **65.0.233.253** was moved to the new account (Elastic IP transfer), so DNS, the sslip.io names and the
apps needed no change. Down about 2 minutes (14:39:54 to 14:42 IST); no trip was open. Checked on the real names:
`/health` 200 on both API names, admin `/login` 200 on both admin names, `POST /auth/otp` with an unknown `app` 400,
a review-number sign-in returned a 365-day token, logs show push enabled (FCM) and uploads to the new bucket, no
errors. Changes: t3a.small instead of t3.small (same size, about 45% cheaper), ports 3000–3001 closed, the KYC
delete permission is in place (a harmless DeleteObject on a nonexistent `kyc/` key is now allowed; it was refused in
the old account, see [staging-kyc-delete-policy.json](staging-kyc-delete-policy.json)), nightly backups live. The old
server `i-0f90806819ce574cd` is stopped, not deleted, and is kept until 19 Dec 2026 as the way back (ROADMAP).

- **Slow upload (mobile data, ~100 KB/s):** when no `package.json`, `package-lock.json`, Dockerfile or migration changed
  since the deployed build, ship only the build outputs (~3 MB instead of ~450 MB): copy `apps/api/dist`,
  `apps/api/prisma` and `apps/api/src/generated` out of the new API image and `/app/apps/admin` out of the new admin
  image, then on the server build `FROM tamiltaxi-api:prev` / `FROM tamiltaxi-admin:prev` with those folders
  replaced, tag the result `:local` and `up -d --no-build`. Used on 30 Sep 2026.
- **SSH from a mobile network:** carrier NAT can show one IP to `checkip.amazonaws.com` and use another towards AWS,
  so a rule for the first still times out. Find the one the server sees in `$SSH_CLIENT` (open 22 briefly, connect,
  allow that /32, close the wide rule again). "Too many authentication failures": the SSH agent offers its other
  keys first; add `-o IdentitiesOnly=yes`. Port 22 in `tamiltaxi-web` is opened for the deploying machine's IP
  and closed again after (the old `rido-sg` kept a list of allowed IPs).

**Capacity (load test 12 Dec 2026, t3.small; `scripts/loadtest/`, details in system-design-notes.md):** a copy of
staging (same images, Postgres, Redis, admin, Caddy with TLS; no Google key) driven by simulated apps on a second
machine. Open apps: 1,000 drivers (GPS every 5 s) + 2,000 riders (nearby every 15 s), 3,000 sockets, pass at p95
109 ms; 1,200 + 2,400 (3,600 sockets) is the edge (p95 220 ms, 75 MB RAM free); 1,350 + 2,700 collapse (RAM gone,
sockets drop, reconnects take the rest down). Bookings: on top of 1,000 drivers and 1,000 riders, 240 a minute pass
(all matched, driver assigned p50 4.3 s, p95 16 s); 300 fail (API at 98% of its core). Costs: a GPS fix ~1.15 ms of API
CPU (1,000 drivers = 23% of a core), `GET /drivers/nearby` ~4 ms (SD-2), a whole ride ~80 ms; Caddy ~230 KB of RAM
per open connection, the API ~60 KB. In trips (25-minute trips, half the fleet busy at the peak, busiest hour 10% of
the day): about 12,000 a day in the test's mix, up to about 20,000 with fewer riders on Home. Limits, in order: RAM for
open connections (2 GB shared, SD-34); one Node process (about one core); t3 CPU credits (staging runs "unlimited", so
peaks bill a little surplus instead of throttling); single server (no failover). Past the limit it fails all at once
(SD-35). Next steps: t3.medium (4 GB, about ₹1,500 a month more) for connections; then SD-2 and SD-8 (RDS + 2 API
instances behind an ALB with the Socket.IO Redis adapter) for CPU. Not tested: Google Maps calls, FCM pushes, phones on
mobile networks. The 26 Sep 2026 test measured one cheap endpoint (cached fare quotes, ~890 req/s).

HTTP keep-alive is 65 s (`main.ts`); with Node's 5 s default the apps sometimes reused a closed connection and showed
"You're offline". The apps also retry idempotent requests once after a dropped connection (`ApiClient`).

**Website hosting:** the owner hosts `apps/web` separately; pushing the repository triggers that hosting provider's
automatic deployment. The EC2 staging stack serves API/admin only. The temporary website host added during the
3 Oct deployment was removed at the owner's request; do not add website hosting to EC2 redeploys.

**Nightly backups** (`scripts/backup_db.sh`, live since the move to the new AWS account on 12 Dec 2026): cron as `ubuntu` at 21:30 UTC (03:00 IST) runs `/opt/tamiltaxi/backup_db.sh`, which writes a `pg_dump -Fc` to
`/opt/tamiltaxi/backups/db-<UTC time>.dump` (the newest 7 kept; Server health shows the newest entry) and copies it to
`s3://$BACKUP_BUCKET/db/` (`.env`; private, SSE-S3, a lifecycle rule deletes copies after 30 days). The instance role
may only `PutObject` there (inline policy `db-backups`), so the server can't read or delete old copies. Log:
`/opt/tamiltaxi/backup.log`. Restore: `docker compose exec -T postgres pg_restore -U tamiltaxi -d tamiltaxi --clean
--if-exists --no-owner < backups/<file>`.

**Redeploy** (images are built locally so the small instance never runs `next build`):

```bash
set -a; . ./.env; . apps/admin/.env.local; set +a   # .env.local holds the Map IDs (.dockerignore keeps it out of the image)
docker build -f apps/api/Dockerfile -t tamiltaxi-api:local .
docker build -f apps/admin/Dockerfile --build-arg NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY="$GOOGLE_MAPS_BROWSER_KEY" \
  --build-arg NEXT_PUBLIC_GOOGLE_MAP_ID="$NEXT_PUBLIC_GOOGLE_MAP_ID" \
  --build-arg NEXT_PUBLIC_GOOGLE_MAP_ID_NO_PLACES="$NEXT_PUBLIC_GOOGLE_MAP_ID_NO_PLACES" -t tamiltaxi-admin:local .
docker save tamiltaxi-api:local tamiltaxi-admin:local | gzip -1 | ssh -i ~/.ssh/rido-key.pem ubuntu@65.0.233.253 'gunzip | docker load'
scp -i ~/.ssh/rido-key.pem docker-compose.yml ubuntu@65.0.233.253:/opt/tamiltaxi/ && scp -i ~/.ssh/rido-key.pem -r caddy ubuntu@65.0.233.253:/opt/tamiltaxi/
ssh -i ~/.ssh/rido-key.pem ubuntu@65.0.233.253 'cd /opt/tamiltaxi && docker compose -f docker-compose.yml -f docker-compose.prod.yml --profile https up -d --no-build'
```

**HTTPS one-time setup:** open 80 and 443 in the security group (done in `tamiltaxi-web`;
`aws ec2 authorize-security-group-ingress --profile tamiltaxi --group-id sg-0827599e32d66aa5b --ip-permissions
'IpProtocol=tcp,FromPort=80,ToPort=80,IpRanges=[{CidrIp=0.0.0.0/0}]' 'IpProtocol=tcp,FromPort=443,ToPort=443,IpRanges=[{CidrIp=0.0.0.0/0}]'`),
add `ADMIN_COOKIE_SECURE=true` (admin login then needs the HTTPS URL) to `/opt/tamiltaxi/.env`, and run the
redeploy with `--profile https`. Caddy's certificates live in the `caddy_data` volume.

If your IP changes, SSH times out: authorize port 22 in `tamiltaxi-web` (`sg-0827599e32d66aa5b`, profile `tamiltaxi`) for the new IP. An Elastic IP costs money while it isn't attached to a running instance, so release it if the server is terminated.

---

## 10. Not done yet / next steps

| Item | Notes |
|---|---|
| Apps → API | **Done (26 Sep 2026)**: both apps run on the API by default (see 7b); mock mode via `--dart-define=TT_LIVE_API=false`. Needs a real-phone pass (two phones: passenger + approved online driver) |
| Push (FCM) | **Done (26 Sep 2026)**, see 7c. Verify on phones; rotate the service-account key that was pasted in chat (`e73622ac…`) and update `FIREBASE_SERVICE_ACCOUNT_B64` on the server |
| Driver re-search | **Done (28 Sep 2026)**: a driver cancel before pickup sends the trip back to searching (≤ `maxReassigns`), see 6 "Reassign on driver cancel" |
| GPS path follow-ups | Breadcrumbs, actual distance and fare flags **Done (28 Sep 2026)**. Later: admin settings for the thresholds (50 m, 120 km/h, 2 km gap, max(1.2 km, 25 %)), snap-to-road for a nicer path, a per-driver mock-GPS count across trips |
| Cancellations follow-ups | Waiting charge, fault verdict, cancellation fee (off) and driver pauses **Done (28 Sep 2026)**. Later: decide the fee policy (then tell passengers before they cancel: the cancel sheet should say "₹10 fee"), a way to waive a due, a "moving away" signal from the pickup-progress job and ETA growth (today: straight-line distance vs accept), per-city thresholds, a pause appeal flow |
| Driver ranking | **Done (28 Sep 2026)**: 7-day offer record + idle bonus, see 6 Dispatch step 4. Later: per-city weights, an actual-pickup-distance term (Namma Yatri has one), show drivers their own acceptance rate in the app, backfill the counters from `TripCancellation` after a Redis flush |
| Trip `updatedAt` | Add to Trip JSON so apps can order pushed updates reliably (apps guard with a status order today). Tracked as SD-4 in [system-design-notes.md](system-design-notes.md), with the other real-time optimizations |
| SOS / tracking link | **Done (28 Sep 2026)**: tracking link, server SOS and the admin SOS page, see 6d. Later: a realtime admin channel (the page polls), SMS to contacts from the server (paid, so the phone's SMS app is used) |
| Women-driver preference | **Done (27 Sep 2026)** as Butterfly: booking sends `womenDriver`, dispatch filters (ONLY) or ranks (PREFERRED) by driver gender, see 7 Dispatch step 4 |
| Selfie / DOB | **Removed (4 Nov 2026)** with Didit: no sign-up or daily selfie; an admin matches the licence and Aadhaar to the profile photo (6c) |
| CI | **Done (29 Sep 2026)**: `.github/workflows/ci.yml` runs `npm ci`, `npm run check` and the API e2e suite (Postgres + Redis service containers) on every push and PR. Flutter is pinned to 3.47.4, the version the apps are built with (11 Dec 2026: on 3.50.3 widget tests failed, see the ROADMAP item "Move the apps to Flutter 3.50"). **GitHub sync (17 Oct 2026):** `.github/workflows/github-sync.yml` runs `scripts/sync_github.py` when `docs/RELEASES.md` or `docs/ROADMAP.md` changes on `main`: a GitHub release (and tag) per app version and staging deploy, a milestone per roadmap section, an issue per roadmap item, and the planning labels. A roadmap label the script doesn't know stops the sync before anything changes, naming the item (11 Dec 2026). The routine is in [docs/GITHUB.md](../GITHUB.md). Later: APK build artifacts |
| Open source | **Done (29 Sep 2026)**: AGPL-3.0, CONTRIBUTING / CODE_OF_CONDUCT / SECURITY, issue and PR templates, real package READMEs; business docs moved to git-ignored `docs/private/`; debug builds allow cleartext HTTP to a local API (`src/debug/res/xml/network_security_config.xml`) |
| Cost plan | See [COST_AND_SCALING.md](../COST_AND_SCALING.md): the P-10 ETA change (§5) and self-hosted OSRM (§6) are planned, not built |
| Hosting | **Staging live (26 Sep 2026)**: see "9b. AWS deployment". **HTTPS: Done (27 Sep 2026)** via Caddy on sslip.io names. **Domain: Done (4 Nov 2026)**: `api.tamiltaxi.co.in` and `admin.tamiltaxi.co.in` (the apps move to it in 0.1.2; the sslip.io API name stays until older apps are gone). Later: RDS/ElastiCache when load needs it |
| Secrets | AWS Secrets Manager / SSM for `JWT_SECRET`, Google keys, DB password |
| Observability | Structured logs → CloudWatch; health checks already exposed |
| Payments | Not needed: the app is free and has no driver plans (6a) |
| Login codes | **Done (15 Oct 2026)**: on WhatsApp through WATX; by SMS through StartMessaging 3–9 Dec 2026; since 9 Dec on WhatsApp with SMS as the backup, see "Login codes on WhatsApp, SMS as the backup" in 6. Later: "Get the code by SMS" in the apps for numbers without WhatsApp |
| Admin panel | **Done (25 Sep 2026)**: `apps/admin`, all modules above. KYC files open via `/files/:name` (S3). Follow-up: no 2FA/IP allow-list for admins yet |
| Google Maps on device | Verify the Google engine on a real phone with keys (never run with a key yet) |
| Google logo padding | **Done**: `TtMap.mapPadding` (→ `GoogleMap.padding`) on map screens with sheets; the Google fit works inside the padded area and, since 2 Oct 2026, places the camera again once the map exists (Android applied the padding after the initial camera, hiding fitted routes behind sheets). The flutter_map fallback ignores it (passenger: `sheetMapInsets`). **Logo hidden (owner, 13 Nov 2026, like Namma Yatri's):** the native padding stops 36 dp lower (`_logoStrip`), so the logo sits under the sheet, or the map reaches 36 dp below the screen's edge where nothing covers it; fits keep clear of that strip. Google's Maps terms ask for the logo to be visible, so this risks the key: the owner chose it knowing that. |
| Two-wheeler routing | **Changed (28 Sep 2026)**: the backend routes every vehicle as DRIVE. TWO_WHEELER is beta (Google requires an in-app warning) and bills at Routes Enterprise (3× Essentials, 7k free); bike fares are priced on the car route so the booked fare matches P-10. Google Routes billing: `vehicleStopover` (fare routes) bills at Pro; ETAs stay Essentials |
| Google search in pickers | **Done**: saved-place editor and parcel picker search through the API |
| Google Maps improvements | **Done (28 Sep 2026)**: shortest-route fares (`computeAlternativeRoutes`), traffic-aware travel time for display (`travelMin`, fare unchanged), "Near X" pickup landmarks (address descriptors → `Trip.pickupLandmark`), service-area-restricted search with distances, and one Route Matrix call for driver ETAs. Billing table in 7. Later: a phone check of P-09 / D-16 with real landmarks. Plus-code addresses not typed `plus_code` ("X2JR+9H, ELGI Nagar") are skipped or trimmed: **Done (28 Sep 2026)** |
| Website | **Built (30 Sep 2026), externally hosted by the owner**, see 6e and 9b. Before Play submission: confirm the production domain and create the `support@tamiltaxi.co.in` mailbox (the site and driver app publish it), set `site.onPlayStore` once live (**Done (3 Nov 2026)**: both apps live on Google Play). In-app privacy text: **Done (1 Oct 2026)**: it now says drivers see the rider's phone number (as the website does) and the chat header no longer says "Number hidden"; masking would need a paid telephony service. **Self-serve account deletion: Done (3 Oct 2026)** in both apps and admin; trip addresses/routes remain in historical records |
| Support WhatsApp | **Done (3 Oct 2026)**: both apps open `wa.me/<number>` and telephone links for the configured support number; no fake default number, buttons hide while unconfigured |
| H3 | See plan below |

---

## H3 plan (owner recommendation #1)

[H3](https://h3geo.org) (Uber's hexagonal grid). **Implemented (25 Sep 2026)**; references: https://www.uber.com/in/en/blog/h3/ and "How Uber finds your driver in seconds".

| Use | How | Replaces |
|---|---|---|
| Driver–passenger matching | **Done (25 Sep 2026):** drivers indexed at res 8; pickup hex then rings outward; ranked by road ETA per hex pair; batched assignment | Redis GEOSEARCH radius (removed) |
| Demand zones and surge | **Done:** bookings counted per res-7 hex per minute as **distinct passengers** (Redis set `h3:riders:<min>:<cell>`, 26 Sep 2026; one person retrying can't create surge; cells in `h3:req:<min>`); every 60 s `DemandService` compares requests (last `demandWindowMin`) with free drivers in the hex → `surgeFor` (1 + sensitivity × (ratio − 1), ≤ maxMultiplier, floor 0.05) → **k-ring smoothing** (own × 0.6 + ring-1 mean × 0.4, avoids price cliffs at hex edges) → `h3:surge:<cell>` (3 min TTL). Fares use max(zone surge / default, live surge). Public `GET /v1/demand` for the driver app's "High demand" areas. **Fake demand (5 Nov 2026):** only riders with a finished ride or delivery count, never an account with a `Driver` row (`DemandService.countsAsDemand`); a rider's cancel within `QUICK_CANCEL_MS` (60 s) of the search starting, still searching and never taken by a driver, is taken back out (`isQuickCancel`, `forgetRequest`); free drivers are everyone last heard from in the hex within `demandWindowMin` and not busy, **offline ones included** (`h3:seen:<cell>`), so drivers logging off together can't make it surge. New riders' bookings still show on the driver map through its last-hour bookings | Hard-coded demand circles |
| ETA | **Done (multi-resolution 26 Sep 2026):** `HexStatsService` aggregates completed trips (60 days, 3–80 km/h) into `HexStat` at **res 9, 8 and 7** (`res` column; from → to, IST hour, trips, speed = total km / total time, avg minutes); rebuilt daily (Redis lock) or `POST /v1/admin/hex-stats/rebuild`; kept in memory. Lookup backs off: exact hour at res 9 → 8 → 7, then the all-day average at res 9 → 8 → 7, first with ≥ `historicalEtaMinTrips`. `EtaService` order: learned speed from the exact points (in memory, free) → Google Routes → 20 km/h estimate (`geo/eta-model.ts`); road/estimate cached per res-8 cell pair 10 min | 18 km/h constant; res-7 only |

Resolutions used: res 8 (≈0.74 km²) for service areas, zones, the driver index, trip cells and heatmaps; res 7
(≈5 km², parent of 7 res-8 cells) for demand/supply and surge; learned speeds at res 9 (≈0.1 km²), 8 and 7 with
back-off, so busy streets get street-level speeds while quiet areas still get a stable district average.
Compaction: `GET /v1/cities/:id/service-area?compact=true` returns `compactCells` output (mixed resolutions) for
small app payloads. The apps draw the API's hex outlines (`/demand/hotspots`), so they need no H3 library; mock mode uses look-alike hexes (7a0).

Status (25 Sep 2026): **all parts live** (service areas, zones, dispatch, heatmaps, live surge, learned ETA). New settings:
dynamicSurgeEnabled, surgeSensitivity, demandWindowMin, surgeMinRequests, historicalEtaMinTrips.

Fixed 25 Sep 2026: `/admin/users?role=&blocked=` (added to `ListQueryDto`) and the API image seed crash (`h3.util.ts`
copied into the runtime image).

Gotcha learned: Prisma queries are lazy; `void prisma.x.create(...)` never runs. Always `await` or attach `.catch()`.

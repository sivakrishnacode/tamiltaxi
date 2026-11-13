
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:tamiltaxi_data/tamiltaxi_data.dart';
import 'package:tamiltaxi_ui/tamiltaxi_ui.dart';

import '../../common/map_insets.dart';
import '../../router/routes.dart';
import '../../state/nearby_vehicles.dart';
import '../../state/passenger_session.dart';
import '../../state/ride_flow.dart';
import 'p10b_who_is_riding_sheet.dart';
import 'p11_fare_details_sheet.dart';
import 'widgets/outstation_offer_sheet.dart';

/// P-10 Choose vehicle, like Namma Yatri's: the pickup over the drop in a pill at the top, the route on the map with a
/// pin at each end, then the sheet: "Choose a ride" with the distance and time under it and "For me", Pink Taxi for women riders (a woman driver,
/// first or only; the list turns pink), one 60 dp row per tier ("3 min away · Drop 9:24 PM", Fastest; only the
/// selected one outlined, its ⓘ opens fare details), then "Cash / UPI" and "Book Bike · ₹38" pinned at the bottom.
/// The map fills the screen; the sheet opens high showing every ride, with the route fitted in the map above it, and
/// drags down for more map. Wherever the sheet settles, the route re-fits in the map left above it (like Namma Yatri's).
class P10ChooseVehicleScreen extends ConsumerStatefulWidget {
  const P10ChooseVehicleScreen({super.key, this.showcase = false});

  /// Opened on its own from the Design gallery: render seed state, start no timers.
  final bool showcase;

  @override
  ConsumerState<P10ChooseVehicleScreen> createState() => _P10ChooseVehicleScreenState();
}

class _P10ChooseVehicleScreenState extends ConsumerState<P10ChooseVehicleScreen> {
  /// Sheet stops (fractions of the screen), like Namma Yatri's: it opens at [_high] with every ride in view and the
  /// route fitted in the strip above; drag down to [_low] and the route fills the bigger map.
  static const _low = 0.42;
  static const _high = 0.72;

  final _sheet = DraggableScrollableController();

  /// Sheet size the map is padded by, updated once a drag settles: the route then re-fits above the sheet
  /// (re-padding the platform map on every drag frame would stutter, see P-07).
  final ValueNotifier<double> _paddedExtent = ValueNotifier(_high);
  Timer? _padTimer;

  void _sheetMoved() {
    // Rested at a stop for a moment (after the drag and the snap): re-pad the map.
    _padTimer?.cancel();
    _padTimer = Timer(const Duration(milliseconds: 200), () {
      if (mounted && _sheet.isAttached) _paddedExtent.value = (_sheet.size * 100).round() / 100;
    });
  }

  @override
  void dispose() {
    _padTimer?.cancel();
    _sheet.dispose();
    _paddedExtent.dispose();
    super.dispose();
  }

  @override
  void initState() {
    super.initState();
    _sheet.addListener(_sheetMoved);
    // Live API: the fares shown and booked are the server's quotes. P-10 is always a local ride (rentals and
    // outstation have their own screens).
    if (!widget.showcase) {
      Future.microtask(() {
        final flow = ref.read(rideFlowProvider.notifier)..clearMode();
        // Back from a rental / outstation screen: the cab tiers alone were selectable, keep the choice valid.
        return flow.loadQuotes();
      });
    }
  }

  Future<void> _book() async {
    final state = ref.read(rideFlowProvider);
    final places = ref.read(placesRepositoryProvider);
    final demoOutside = ref.read(demoSettingsProvider).outsideServiceArea;
    final outsidePoint = !places.isInServiceArea(state.pickup.location)
        ? state.pickup.location
        : !places.isInServiceArea(state.drop.location)
            ? state.drop.location
            : null;
    // Only the drop is beyond the city: outstation instead (P-35 replaces this screen).
    if (!demoOutside && outsidePoint == state.drop.location) {
      await offerOutstation(context, ref, state.drop, replace: true);
      return;
    }
    if (demoOutside || outsidePoint != null) {
      context.push(Routes.serviceUnavailable, extra: demoOutside ? null : outsidePoint);
      return;
    }
    final error = await ref.read(rideFlowProvider.notifier).book();
    if (!mounted) return;
    if (error != null) {
      showTtSnack(context, error);
      return;
    }
    context.go(Routes.findingDriver);
  }

  @override
  Widget build(BuildContext context) {
    final t = context.type;
    final state = ref.watch(rideFlowProvider);
    final flow = ref.read(rideFlowProvider.notifier);
    ref.watch(currentProfileProvider); // Butterfly shows once the profile (gender) has loaded
    final live = ref.watch(isLiveApiProvider);
    // Live API: wait for the server's quotes; never show a locally computed fare.
    final quotesReady = !live || widget.showcase || state.serverQuotes != null;
    final quote = state.quote;
    // Before the phone is located the pickup is only a stand-in: no pin, route or vehicles around it.
    final noPickup = state.pickup.isUnknownPickup && !widget.showcase;
    final route = noPickup ? const <LatLng>[] : state.routeOrDefault;
    final womenDriver = flow.womenDriver;
    final fastest = _fastestKind(state.quotes);
    final anyQuotes = flow.bookAnyQuotes;
    final anyRange = anyQuotes.isEmpty ? '' : '${formatInr(anyQuotes.first.total)}–${formatInr(anyQuotes.last.total)}';
    final now = TtClock.now();
    String subtitleOf(FareQuote q) {
      final eta = q.pickupEtaMin;
      if (eta == null) return womenDriver == WomenDriverPref.only ? 'No women drivers nearby right now' : 'No drivers nearby right now';
      // Drop time from Google's traffic-aware minutes when known (the fare's own minutes are on P-11).
      return '$eta min away · Drop ${formatTime(now.add(Duration(minutes: eta + q.tripMin)))}';
    }

    return Scaffold(
      backgroundColor: TtColors.surface,
      body: LayoutBuilder(
        builder: (context, c) {
          final safeTop = MediaQuery.paddingOf(context).top;
          return Stack(
            fit: StackFit.expand,
            children: [
              Positioned.fill(
                child: ValueListenableBuilder<double>(
                  valueListenable: _paddedExtent,
                  builder: (context, padded, _) {
                    // Padded by the sheet where it settled: the camera animates to fit the route above it.
                    final sheetPx = c.maxHeight * padded;
                    return TtMap(
                      center: noPickup ? state.drop.location : null,
                      pickup: noPickup ? null : state.pickup.location,
                      drop: state.drop.location,
                      route: route,
                      // The free vehicles that could take the selected tier (bikes and scooters for Bike), like
                      // Rapido.
                      vehicles: noPickup ? const [] : nearbyMarkers(ref, state.pickup.location, kinds: state.vehicle.servedBy),
                      // The route fills the map above the sheet, like RedTaxi's.
                      fitPoints: noPickup ? null : route,
                      // Below the back button and the places pill. The Google map is padded by the sheet
                      // ([TtMap.mapPadding]); flutter_map has no such padding, so the sheet is in the fit padding there.
                      fitPadding: EdgeInsets.fromLTRB(40, safeTop + 66, 40, 40 + (TtMap.usesGoogle ? 0 : sheetPx)),
                      mapPadding: sheetMapPadding(sheetPx),
                      attributionPadding: EdgeInsets.only(bottom: sheetPx),
                      // The route keeps drawing itself (like RedTaxi / Ola); a pin with an icon at each end, the names
                      // in the pill above (like Namma Yatri).
                      animateRoute: !noPickup,
                      placePins: true,
                    );
                  },
                ),
              ),
              // Back, and the pickup over the drop in a slim pill (Namma Yatri's, 42 dp): tap it to change either on
              // "Plan your ride".
              Positioned(
                left: 0,
                top: 0,
                right: 0,
                child: SafeArea(
                  child: Padding(
                    padding: const EdgeInsets.fromLTRB(TtSpacing.l, TtSpacing.m, 56, 0),
                    child: Row(
                      children: [
                        MapCircleButton(
                          icon: Symbols.arrow_back_rounded,
                          tooltip: 'Back',
                          size: _PlacesPill.height,
                          onPressed: () => context.canPop() ? context.pop() : context.go(Routes.ride),
                        ),
                        const SizedBox(width: 10),
                        Flexible(
                          child: _PlacesPill(
                            pickup: noPickup ? 'Choose your pickup' : _placeName(state.pickup),
                            drop: state.drop.name,
                            onTap: widget.showcase ? null : () => context.go(Routes.search),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              DraggableScrollableSheet(
                controller: _sheet,
                initialChildSize: _high,
                minChildSize: _low,
                maxChildSize: _high,
                snap: true,
                snapAnimationDuration: const Duration(milliseconds: 240),
                builder: (context, scroll) => DecoratedBox(
                  decoration: const BoxDecoration(
                    color: TtColors.surface,
                    borderRadius: TtRadii.sheetTop,
                    boxShadow: TtShadows.raised,
                  ),
                  child: SafeArea(
                    top: false,
                    child: Column(
                      children: [
                        Expanded(
                          child: ListView(
                            controller: scroll,
                            padding: const EdgeInsets.symmetric(horizontal: TtSpacing.l),
                            children: [
                              const SheetHandle(),
                              // The title with the distance and time under it (like Namma Yatri's), and who's riding. Fare
                              // details open from the ⓘ on the selected ride.
                              SizedBox(
                                height: 48,
                                child: Row(
                                  children: [
                                    Expanded(
                                      child: Column(
                                        mainAxisAlignment: MainAxisAlignment.center,
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Text('Choose a ride', style: t.bodySemibold),
                                          const SizedBox(height: 2),
                                          noPickup
                                              ? Text('Choose your pickup', style: t.caption.copyWith(color: TtColors.navy500))
                                              : quotesReady
                                                  ? _RouteFacts(estimate: state.estimate)
                                                  : Text('Getting fares…', style: t.caption.copyWith(color: TtColors.navy500)),
                                        ],
                                      ),
                                    ),
                                    _RiderChip(
                                      rider: state.rider,
                                      onTap: () async {
                                        final me = ref.read(currentProfileProvider).firstName;
                                        final choice = await P10bWhoIsRidingSheet.show(context, me: me, current: state.rider);
                                        if (choice != null) flow.setRider(choice.rider);
                                      },
                                    ),
                                  ],
                                ),
                              ),
                              // Women riders: Pink Taxi right here, in view (a woman driver, preferred or only).
                              if (flow.canUseButterfly) ...[
                                PinkTaxiStrip(
                                  value: womenDriver,
                                  onChanged: flow.setWomenDriver,
                                  riderName: state.rider?.firstName,
                                ),
                                const SizedBox(height: TtSpacing.s),
                              ] else
                                const SizedBox(height: 2),
                              if (!quotesReady)
                                noPickup
                                    ? const _QuotesPending(error: kChoosePickupForFares, onRetry: null)
                                    : _QuotesPending(error: state.quotesError, onRetry: flow.loadQuotes)
                              else ...[
                              // Book Any (like Ola): the nearest Auto, Mini, Sedan or SUV, at that vehicle's fare.
                              if (anyQuotes.length >= 2) ...[
                                VehicleOptionCard(
                                  icon: Symbols.local_taxi_rounded,
                                  art: _BookAnyArt(pink: womenDriver.isOn),
                                  name: 'Book Any',
                                  subtitle: _vehicleList(anyQuotes),
                                  capacity: _seatRange(anyQuotes),
                                  fare: anyQuotes.first.total,
                                  fareText: anyRange,
                                  accent: womenDriver.isOn ? TtColors.butterfly600 : TtColors.coral500,
                                  selected: state.bookAny,
                                  onTap: flow.selectBookAny,
                                  onInfo: () => showTtSnack(
                                    context,
                                    'Book Any asks the nearest ${_vehicleList(anyQuotes)} drivers at once. '
                                    'You pay the fare of the one that comes.',
                                  ),
                                ),
                                const SizedBox(height: 2),
                              ],
                              for (final q in state.quotes) ...[
                                VehicleOptionCard(
                                  icon: q.vehicle.kind.icon,
                                  art: VehicleArt(q.vehicle.kind, pink: womenDriver.isOn),
                                  accent: womenDriver.isOn ? TtColors.butterfly600 : TtColors.coral500,
                                  name: q.vehicle.name,
                                  subtitle: subtitleOf(q),
                                  capacity: q.vehicle.capacityLabel,
                                  fastest: q.vehicle.kind == fastest,
                                  fare: q.total,
                                  badge: q.vehicle.badge,
                                  badgeTone: q.vehicle.badge == 'Comfort' || q.vehicle.badge == 'Fastest'
                                      ? VehicleBadgeTone.navy
                                      : VehicleBadgeTone.coral,
                                  selected: !state.bookAny && q.vehicle.kind == state.vehicle,
                                  onTap: () => flow.selectVehicle(q.vehicle.kind),
                                  onInfo: () => P11FareDetailsSheet.show(context),
                                ),
                                const SizedBox(height: 2),
                              ],
                              ],
                              const SizedBox(height: TtSpacing.s),
                            ],
                          ),
                        ),
                        // Pinned under the list at every sheet height.
                        if (!noPickup) const _PayNote(),
                        Padding(
                          padding: EdgeInsets.fromLTRB(TtSpacing.l, noPickup ? TtSpacing.s : 0, TtSpacing.l, TtSpacing.l),
                          child: noPickup
                              ? TtButton(label: 'Choose your pickup', onPressed: () => context.push(Routes.pinPickupOnMap))
                              : TtButton(
                                  label: !quotesReady
                                      ? 'Book'
                                      : state.bookAny && anyQuotes.length >= 2
                                          ? 'Book Any · $anyRange'
                                          : 'Book ${quote.vehicle.name} · ${formatInr(quote.total)}',
                                  loading: state.busy,
                                  onPressed: quotesReady && !state.busy ? _book : null,
                                ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}

/// A place's name in the places pill: the phone's location ("Current location") by its street address, like Ola's.
String _placeName(Place p) => p.id == 'current' && p.address.trim().isNotEmpty ? p.address : p.name;

/// "Auto, Mini, Sedan or SUV".
String _vehicleList(List<FareQuote> quotes) {
  final names = [for (final q in quotes) q.vehicle.name];
  return names.length < 2 ? names.join() : '${names.sublist(0, names.length - 1).join(', ')} or ${names.last}';
}

/// "3–6 seats" across Book Any's vehicles.
String? _seatRange(List<FareQuote> quotes) {
  final seats = [
    for (final q in quotes)
      if (RegExp(r'^(\d+) seats?$').firstMatch(q.vehicle.capacityLabel)?.group(1) case final n?) int.parse(n),
  ]..sort();
  if (seats.isEmpty) return null;
  return seats.first == seats.last ? '${seats.first} seats' : '${seats.first}–${seats.last} seats';
}

/// Book Any's picture: an auto behind a car, in the same miniature style.
class _BookAnyArt extends StatelessWidget {
  const _BookAnyArt({this.pink = false});
  final bool pink;

  @override
  Widget build(BuildContext context) => SizedBox(
        width: 56,
        height: 40,
        child: Stack(
          clipBehavior: Clip.none,
          children: [
            Positioned(left: -6, top: -4, child: VehicleArt(VehicleKind.auto, width: 40, height: 29, pink: pink)),
            Positioned(right: -6, bottom: -2, child: VehicleArt(VehicleKind.cab, width: 46, height: 33, pink: pink)),
          ],
        ),
      );
}

/// The vehicle with the earliest drop (pickup ETA + ride time); null on a tie or when fewer than two are known.
VehicleKind? _fastestKind(List<FareQuote> quotes) {
  final known = [
    for (final q in quotes)
      if (q.pickupEtaMin != null) (kind: q.vehicle.kind, at: q.pickupEtaMin! + q.tripMin),
  ];
  if (known.length < 2) return null;
  known.sort((a, b) => a.at.compareTo(b.at));
  return known[0].at < known[1].at ? known[0].kind : null;
}

/// The pickup over the drop, as Namma Yatri shows them: a 42 dp white pill as wide as the names (up to the screen),
/// the pickup small and grey, the drop bold. A tap opens "Plan your ride" to change either.
class _PlacesPill extends StatelessWidget {
  const _PlacesPill({required this.pickup, required this.drop, required this.onTap});
  final String pickup;
  final String drop;
  final VoidCallback? onTap;

  static const double height = 42;

  @override
  Widget build(BuildContext context) {
    final t = context.type;
    Widget line(IconData icon, Color color, String text, TextStyle style) => Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, size: 14, fill: 1, color: color),
            const SizedBox(width: 5),
            Flexible(child: Text(text, maxLines: 1, overflow: TextOverflow.ellipsis, style: style)),
          ],
        );
    return Semantics(
      button: onTap != null,
      label: 'From $pickup to $drop. Change',
      excludeSemantics: true,
      child: Material(
        color: TtColors.surface,
        elevation: 2,
        shadowColor: TtColors.shadow,
        shape: const StadiumBorder(),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: onTap,
          child: SizedBox(
            height: height,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 18),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                mainAxisSize: MainAxisSize.min,
                children: [
                  line(Symbols.pin_drop_rounded, TtColors.navy500, pickup,
                      t.bodySmallMedium.copyWith(fontSize: 13, height: 1.2, color: TtColors.navy500)),
                  const SizedBox(height: 1),
                  line(Symbols.location_on_rounded, TtColors.navy900, drop,
                      t.bodySemibold.copyWith(fontSize: 15, height: 1.2, color: TtColors.navy900)),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// "⤳ 4.2 km · ◷ 14 min" under the title, like Namma Yatri's (travel time when known).
class _RouteFacts extends StatelessWidget {
  const _RouteFacts({required this.estimate});
  final RouteEstimate estimate;

  @override
  Widget build(BuildContext context) {
    final style = TtTextStyles.tabular(context.type.caption.copyWith(color: TtColors.navy700));
    return Semantics(
      label: '${estimate.distanceKm.toStringAsFixed(1)} kilometres, ${estimate.tripMin} minutes',
      excludeSemantics: true,
      child: Text.rich(
        TextSpan(children: [
          const WidgetSpan(
            alignment: PlaceholderAlignment.middle,
            child: Padding(
              padding: EdgeInsets.only(right: 3),
              child: Icon(Symbols.conversion_path_rounded, size: 14, color: TtColors.navy500),
            ),
          ),
          TextSpan(text: '${estimate.distanceKm.toStringAsFixed(1)} km'),
          TextSpan(text: '  ·  ', style: style.copyWith(color: TtColors.navy500)),
          const WidgetSpan(
            alignment: PlaceholderAlignment.middle,
            child: Padding(
              padding: EdgeInsets.only(right: 3),
              child: Icon(Symbols.schedule_rounded, size: 14, color: TtColors.navy500),
            ),
          ),
          TextSpan(text: '${estimate.tripMin} min'),
        ]),
        style: style,
        maxLines: 1,
        overflow: TextOverflow.ellipsis,
      ),
    );
  }
}

/// "For me" / "For Anjali" chip that opens P-10b "Who's riding?".
class _RiderChip extends StatelessWidget {
  const _RiderChip({required this.rider, required this.onTap});
  final OtherRider? rider;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final t = context.type;
    final r = rider;
    return Semantics(
      button: true,
      label: r == null ? 'Riding: me. Change who is riding' : 'Riding: ${r.firstName}. Change who is riding',
      excludeSemantics: true,
      child: Material(
        color: r == null ? TtColors.inputBg : TtColors.coral50,
        shape: const StadiumBorder(),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: onTap,
          child: Container(
            height: 32,
            constraints: const BoxConstraints(maxWidth: 180),
            padding: const EdgeInsets.only(left: 10, right: 6),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(r == null ? Symbols.person_rounded : Symbols.group_rounded,
                    size: 16, color: r == null ? TtColors.navy700 : TtColors.coral600, fill: 1),
                const SizedBox(width: 4),
                Flexible(
                  child: Text(
                    r == null ? 'For me' : 'For ${r.firstName}',
                    style: t.bodySmallMedium.copyWith(fontSize: 13, color: r == null ? TtColors.navy700 : TtColors.coral700),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
                if (r?.isWoman ?? false) ...[const SizedBox(width: 4), const ButterflyMark(size: 14)],
                const Icon(Symbols.expand_more_rounded, size: 16, color: TtColors.navy500),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Above Book: how the ride is paid ("Cash / UPI · Pay driver directly"); tap for the one-line explanation.
class _PayNote extends StatelessWidget {
  const _PayNote();

  @override
  Widget build(BuildContext context) {
    final t = context.type;
    return InkWell(
      onTap: () => showTtSnack(context, 'Pay your driver by cash or UPI when the ride ends. Tamil Taxi takes 0% of it.'),
      child: Container(
        height: 36,
        padding: const EdgeInsets.symmetric(horizontal: TtSpacing.l),
        decoration: const BoxDecoration(border: Border(top: BorderSide(color: TtColors.divider))),
        child: Row(
          children: [
            const Icon(Symbols.payments_rounded, size: 18, color: TtColors.success),
            const SizedBox(width: TtSpacing.s),
            Text('Cash / UPI', style: t.bodySmallMedium),
            const SizedBox(width: TtSpacing.m),
            Expanded(
              child: Text(
                'Pay driver directly',
                style: t.listMeta,
                textAlign: TextAlign.right,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
            ),
            const SizedBox(width: 4),
            const Icon(Symbols.info_rounded, size: 16, color: TtColors.navy500),
          ],
        ),
      ),
    );
  }
}

/// Pink Taxi (women riders only; code name Butterfly): one slim row with a pink car and a switch. On, it opens two
/// choices, women drivers first (the nearest driver if none is near) or women drivers only, and the list above turns
/// pink (pink vehicles, pink outline). Replaces the large Butterfly card that sat under the list.
class PinkTaxiStrip extends StatelessWidget {
  const PinkTaxiStrip({super.key, required this.value, required this.onChanged, this.riderName});
  final WomenDriverPref value;
  final ValueChanged<WomenDriverPref> onChanged;

  /// Booked for someone else: "A woman driver for Anjali".
  final String? riderName;

  @override
  Widget build(BuildContext context) {
    final t = context.type;
    final on = value.isOn;
    final subtitle = switch (value) {
      WomenDriverPref.none => riderName != null ? 'A woman driver for $riderName' : 'A woman driver, for women riders',
      WomenDriverPref.preferred => 'Women drivers get it first',
      WomenDriverPref.only => 'Women only, may take longer',
    };
    return AnimatedContainer(
      duration: const Duration(milliseconds: 180),
      padding: EdgeInsets.fromLTRB(10, 6, 4, on ? 10 : 6),
      decoration: BoxDecoration(
        color: on ? TtColors.butterfly50 : TtColors.surface,
        borderRadius: TtRadii.cardRadius,
        border: Border.all(color: on ? TtColors.butterfly100 : TtColors.divider),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Semantics(
            toggled: on,
            label: 'Pink Taxi. $subtitle',
            excludeSemantics: true,
            child: InkWell(
              borderRadius: TtRadii.cardRadius,
              onTap: () => onChanged(on ? WomenDriverPref.none : WomenDriverPref.preferred),
              child: Row(
                children: [
                  const VehicleArt(VehicleKind.cab, pink: true, width: 48, height: 34),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Row(
                          children: [
                            Text('Pink Taxi', style: t.listTitle.copyWith(color: TtColors.butterfly600)),
                            const SizedBox(width: 4),
                            const ButterflyMark(size: 14),
                          ],
                        ),
                        Text(subtitle, style: t.listMeta, maxLines: 1, overflow: TextOverflow.ellipsis),
                      ],
                    ),
                  ),
                  Switch(
                    value: on,
                    onChanged: (v) => onChanged(v ? WomenDriverPref.preferred : WomenDriverPref.none),
                    trackColor: WidgetStateProperty.resolveWith(
                      (s) => s.contains(WidgetState.selected) ? TtColors.butterfly600 : TtColors.inputBg,
                    ),
                    trackOutlineColor: WidgetStateProperty.resolveWith(
                      (s) => s.contains(WidgetState.selected) ? TtColors.butterfly600 : TtColors.navy500,
                    ),
                  ),
                ],
              ),
            ),
          ),
          if (on) ...[
            const SizedBox(height: 6),
            Row(
              children: [
                const SizedBox(width: 58),
                _PinkChoice(
                  label: 'Women first',
                  selected: value == WomenDriverPref.preferred,
                  onTap: () => onChanged(WomenDriverPref.preferred),
                ),
                const SizedBox(width: TtSpacing.s),
                _PinkChoice(
                  label: 'Women only',
                  selected: value == WomenDriverPref.only,
                  onTap: () => onChanged(WomenDriverPref.only),
                ),
              ],
            ),
          ],
        ],
      ),
    );
  }
}

class _PinkChoice extends StatelessWidget {
  const _PinkChoice({required this.label, required this.selected, required this.onTap});
  final String label;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Semantics(
        selected: selected,
        button: true,
        child: Material(
          color: selected ? TtColors.butterfly600 : TtColors.surface,
          shape: StadiumBorder(side: BorderSide(color: selected ? TtColors.butterfly600 : TtColors.butterfly100)),
          clipBehavior: Clip.antiAlias,
          child: InkWell(
            onTap: onTap,
            child: Container(
              height: 32,
              padding: const EdgeInsets.symmetric(horizontal: 14),
              alignment: Alignment.center,
              child: Text(
                label,
                style: context.type.bodySmallMedium
                    .copyWith(fontSize: 13, color: selected ? TtColors.surface : TtColors.butterfly600),
              ),
            ),
          ),
        ),
      );
}

/// Live API: fares are loading, or failed with [error] (e.g. "Tamil Taxi isn't in this area yet") and a Retry.
class _QuotesPending extends StatelessWidget {
  const _QuotesPending({required this.error, required this.onRetry});
  final String? error;

  /// Null: the message alone (the main button says what to do).
  final VoidCallback? onRetry;

  @override
  Widget build(BuildContext context) {
    final t = context.type;
    final message = error;
    if (message == null) {
      return SkeletonShimmer(
        child: Column(
          children: [
            for (var i = 0; i < 5; i++) ...const [
              SkeletonBox(height: 60),
              SizedBox(height: 2),
            ],
          ],
        ),
      );
    }
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: TtSpacing.l),
      child: Column(
        children: [
          Text(message, style: t.body.copyWith(color: TtColors.navy700), textAlign: TextAlign.center),
          if (onRetry case final retry?) ...[
            const SizedBox(height: TtSpacing.s),
            TtButton.text(label: 'Try again', onPressed: retry),
          ],
        ],
      ),
    );
  }
}

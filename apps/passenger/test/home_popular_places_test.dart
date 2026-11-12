// Home's place rows: the rider's own recent places first, then (while they have fewer than three) their city's
// popular places, marked with a trending icon and never repeating a place they already have.
import 'package:flutter_test/flutter_test.dart';
import 'package:tamiltaxi_data/tamiltaxi_data.dart';
import 'package:tamiltaxi_passenger/router/routes.dart';
import 'package:tamiltaxi_passenger/state/passenger_session.dart';
import 'package:tamiltaxi_ui/tamiltaxi_ui.dart';

import 'support/harness.dart';

Finder _rows({required bool popular}) => find.byWidgetPredicate(
    (w) => w is LocationRow && (popular ? w.icon == Symbols.trending_up_rounded : w.kind == LocationRowKind.recent));

void main() {
  testWidgets('a rider with one recent place gets two popular ones after it, without repeats', (tester) async {
    await pumpRoute(tester, Routes.ride, overrides: [
      recentDestinationsProvider.overrideWith((ref) async => const [Seed.brookefields]),
      popularPlacesProvider.overrideWith((ref) async => const [Seed.brookefields, Seed.airport, Seed.junction, Seed.prozone]),
    ]);
    await tester.pump(const Duration(seconds: 1));
    expect(_rows(popular: false), findsOneWidget);
    expect(_rows(popular: true), findsNWidgets(2));
    expect(find.text(Seed.brookefields.name), findsOneWidget);
    expect(find.text(Seed.airport.name), findsOneWidget);
    expect(find.text(Seed.junction.name), findsOneWidget);
    expect(find.text(Seed.prozone.name), findsNothing, reason: 'three rows at most');
  });

  testWidgets('three recent places of their own: no popular ones', (tester) async {
    await pumpRoute(tester, Routes.ride, overrides: [
      recentDestinationsProvider.overrideWith((ref) async => const [Seed.brookefields, Seed.peelamedu, Seed.rsPuram]),
      popularPlacesProvider.overrideWith((ref) async => const [Seed.airport]),
    ]);
    await tester.pump(const Duration(seconds: 1));
    expect(_rows(popular: false), findsNWidgets(3));
    expect(_rows(popular: true), findsNothing);
  });
}

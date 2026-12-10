import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:tamiltaxi_data/tamiltaxi_data.dart';
import 'package:tamiltaxi_passenger/common/device_location.dart';

void main() {
  tearDown(() => CityDefaults.lastSeen = null);

  test("Home's map starts where the phone was last located, not at the first service city", () async {
    SharedPreferences.setMockInitialValues({});
    final places = ApiPlacesRepository(ApiClient(baseUrl: 'http://api.test/v1', session: await ApiSession.load()));

    // First start: nothing kept yet, so the stand-in pickup is at the first city.
    await LastLocation.load();
    expect(CityDefaults.lastSeen, isNull);
    expect(places.currentLocation.location, CityDefaults.center);

    // A fix is kept on the phone; the next start reads it before the app runs.
    const fix = LatLng(11.0168, 76.9658);
    await LastLocation.save(fix);
    await LastLocation.load();
    expect(places.currentLocation.isUnknownPickup, isTrue, reason: 'still a stand-in: never booked from');
    expect(places.currentLocation.location, fix);
  });
}

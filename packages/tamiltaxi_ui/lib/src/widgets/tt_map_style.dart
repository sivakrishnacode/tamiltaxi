/// Google map style "Tamil Taxi warm" (12 Nov 2026, the owner's pick of seven): warm sand land #F6F3EE, white roads
/// with a warm edge, highways in a soft brand coral #FFD9C7 with their numbers, water #CFE3EF, parks #DCEBD2. Shows
/// the landmarks riders navigate by: the airport, railway and bus stations, hospitals, temples / churches / mosques,
/// parks and attractions (icons muted); shops, offices and other places stay hidden. Was a plain grey map with no
/// place icons or road numbers. Built-up areas and buildings (`landscape.man_made`) are still not drawn: on Android
/// they came out dark grey at mid zoom (about 12–15), so a route across Coimbatore showed dark patches (3 Nov 2026).
const ttGoogleMapStyle = '''
[
  {"elementType": "geometry", "stylers": [{"color": "#f6f3ee"}]},
  {"elementType": "labels.text.fill", "stylers": [{"color": "#5f5a55"}]},
  {"elementType": "labels.text.stroke", "stylers": [{"color": "#ffffff"}, {"weight": 3}]},
  {"featureType": "administrative", "elementType": "geometry", "stylers": [{"visibility": "off"}]},
  {"featureType": "administrative.land_parcel", "stylers": [{"visibility": "off"}]},
  {"featureType": "administrative.locality", "elementType": "labels.text.fill", "stylers": [{"color": "#334155"}]},
  {"featureType": "administrative.neighborhood", "elementType": "labels.text.fill", "stylers": [{"color": "#7b8794"}]},
  {"featureType": "landscape.man_made", "elementType": "geometry", "stylers": [{"visibility": "off"}]},
  {"featureType": "poi", "stylers": [{"visibility": "off"}]},
  {"featureType": "poi.medical", "stylers": [{"visibility": "on"}]},
  {"featureType": "poi.place_of_worship", "stylers": [{"visibility": "on"}]},
  {"featureType": "poi.attraction", "stylers": [{"visibility": "on"}]},
  {"featureType": "poi.park", "stylers": [{"visibility": "on"}]},
  {"featureType": "poi", "elementType": "labels.icon", "stylers": [{"saturation": -60}, {"lightness": 15}]},
  {"featureType": "poi", "elementType": "labels.text.fill", "stylers": [{"color": "#7a6f66"}]},
  {"featureType": "transit", "stylers": [{"visibility": "off"}]},
  {"featureType": "transit.station.airport", "stylers": [{"visibility": "on"}]},
  {"featureType": "transit.station.rail", "stylers": [{"visibility": "on"}]},
  {"featureType": "transit.station.bus", "stylers": [{"visibility": "on"}]},
  {"featureType": "transit.line", "elementType": "geometry", "stylers": [{"visibility": "on"}, {"color": "#d4d8de"}]},
  {"featureType": "poi.park", "elementType": "geometry", "stylers": [{"color": "#dcebd2"}]},
  {"featureType": "poi.park", "elementType": "labels.text.fill", "stylers": [{"color": "#5f8a52"}]},
  {"featureType": "road", "elementType": "geometry.fill", "stylers": [{"color": "#ffffff"}]},
  {"featureType": "road", "elementType": "geometry.stroke", "stylers": [{"color": "#e8e1d8"}]},
  {"featureType": "road.local", "elementType": "labels", "stylers": [{"visibility": "simplified"}]},
  {"featureType": "road.local", "elementType": "labels.text.fill", "stylers": [{"color": "#a59b91"}]},
  {"featureType": "road.arterial", "elementType": "geometry.stroke", "stylers": [{"color": "#ddd3c7"}]},
  {"featureType": "road.arterial", "elementType": "labels.text.fill", "stylers": [{"color": "#7a6f66"}]},
  {"featureType": "road.highway", "elementType": "geometry.fill", "stylers": [{"color": "#ffd9c7"}]},
  {"featureType": "road.highway", "elementType": "geometry.stroke", "stylers": [{"color": "#f6b195"}]},
  {"featureType": "road.highway", "elementType": "labels.text.fill", "stylers": [{"color": "#9a3f1d"}]},
  {"featureType": "water", "elementType": "geometry", "stylers": [{"color": "#cfe3ef"}]},
  {"featureType": "water", "elementType": "labels.text.fill", "stylers": [{"color": "#6d93ad"}]}
]
''';

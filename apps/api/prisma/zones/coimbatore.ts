// Coimbatore's starting pickup points for `seed-zones.ts`: the airport, railway stations and bus stands, plus the big
// malls, hospitals and landmarks riders go to. They are also the "popular places" Home offers a rider with no trips
// yet (GeoService.popularPlaces). Points from OpenStreetMap (© OpenStreetMap contributors, ODbL), looked up 12 Nov
// 2026. Gandhipuram's bus stands and Ukkadam bus stand are left out: the city already has zones by those names. No
// demand, surge or no-service zones: admins add those. Order matters: a hex an earlier zone of the same kind has
// stays with it.
import type { ZoneSeed } from '../seed-zones.js';

/** The airport: res 9, one ring (≈ 1 km across), like Chennai's hubs. */
const hub = (name: string, ...at: [number, number][]): ZoneSeed => ({ name, kind: 'PICKUP_POINT', res: 9, rings: 1, at });
/** A railway station or bus stand: res 10, two rings (≈ 600 m across, for long platforms). */
const station = (name: string, ...at: [number, number][]): ZoneSeed => ({ name, kind: 'PICKUP_POINT', res: 10, rings: 2, at });
/** A mall, hospital or landmark: res 10, one ring (≈ 370 m across), so neighbours stay apart. */
const place = (name: string, ...at: [number, number][]): ZoneSeed => ({ name, kind: 'PICKUP_POINT', res: 10, rings: 1, at });

export const ZONES: readonly ZoneSeed[] = [
  // Transport.
  hub('Coimbatore Airport', [11.03289, 77.04587]), // not "Airport": staging has a surge zone by that name
  station('Coimbatore Junction', [10.99749, 76.96648], [10.9954, 76.96664]), // + back entrance
  station('Coimbatore North station', [11.01834, 76.95572], [11.02022, 76.95461]),
  station('Podanur Junction', [10.96409, 76.9887]),
  station('Peelamedu station', [11.03275, 77.00003]),
  station('Singanallur station', [11.01247, 77.03912]),
  station('Irugur Junction', [11.01594, 77.06782]),
  station('Omni bus stand', [11.02295, 76.9715]),
  station('Mettupalayam Road bus stand', [11.03027, 76.95175]),
  station('Singanallur bus stand', [11.00242, 77.02909]),
  station('Vadavalli bus stand', [11.02676, 76.90583], [11.02792, 76.90594]),

  // Malls.
  place('Brookefields Mall', [11.00887, 76.9594]),
  place('Prozone Mall', [11.0551, 76.99407]),
  place('Fun Republic Mall', [11.02438, 77.01066]),
  place('LuLu Hypermarket', [11.01287, 76.9883]),

  // Hospitals.
  place('Government Hospital (CMCH)', [10.99641, 76.97024]),
  place('KMCH hospital', [11.04261, 77.04061]),
  place('PSG Hospitals', [11.01884, 77.00731]),
  place('GKNM Hospital', [11.0119, 76.98075]),
  place('Ganga Hospital', [11.02613, 76.95249]),
  place('Sri Ramakrishna Hospital', [11.0236, 76.97651]),

  // Landmarks.
  place('CODISSIA', [11.04292, 77.0265]),
  place('TIDEL Park', [11.03224, 77.02009]),
  place('VOC Park', [11.00696, 76.971]),
  place('Race Course', [11.00112, 76.97795]),
];

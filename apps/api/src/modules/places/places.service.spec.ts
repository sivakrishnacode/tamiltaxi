import type { PrismaService } from '../../core/prisma/prisma.service.js';
import type { RedisService } from '../../core/redis/redis.service.js';
import type { GeoService } from '../geo/geo.service.js';
import type { MapsService } from '../maps/maps.service.js';
import { PlacesService } from './places.service.js';

/** Any service-area rectangle (cities come from the database). */
const AREA = { low: { lat: 10.75, lng: 76.69 }, high: { lat: 11.29, lng: 77.24 } };
const pickup = { lat: 11.0183, lng: 76.9725 };

function setup(lastPin: string | null = null) {
  const maps = { isGoogleEnabled: true, autocomplete: vi.fn(async () => []) };
  const geo = { serviceBounds: vi.fn(async () => AREA) };
  const redis = { get: vi.fn(async () => lastPin) };
  const places = new PlacesService({} as PrismaService, maps as unknown as MapsService, geo as unknown as GeoService, redis as unknown as RedisService);
  const restriction = () => (maps.autocomplete.mock.calls[0] as unknown as [{ restriction: unknown }])[0].restriction;
  return { places, geo, restriction };
}

describe('PlacesService.autocomplete: where it searches', () => {
  it('a drop search (the pickup sent) lists other towns too, so the app can offer outstation', async () => {
    const { places, geo, restriction } = setup();
    await places.autocomplete({ input: 'ooty', sessionToken: 's', origin: pickup, userId: 'u1' });
    expect(restriction()).toBeNull();
    expect(geo.serviceBounds).not.toHaveBeenCalled();
  });

  it('an outstation search is never restricted', async () => {
    const { places, restriction } = setup();
    await places.autocomplete({ input: 'ooty', sessionToken: 's', anywhere: true });
    expect(restriction()).toBeNull();
  });

  it('without the pickup it stays inside the city around the last map pin', async () => {
    const { places, geo, restriction } = setup(`11.01,76.97,${Date.now()}`);
    await places.autocomplete({ input: 'gandhipuram', sessionToken: 's', userId: 'u1' });
    expect(geo.serviceBounds).toHaveBeenCalledWith(expect.objectContaining({ lat: 11.01, lng: 76.97 }));
    expect(restriction()).toEqual(AREA);
  });
});

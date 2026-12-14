import { describe, it, expect, vi, afterEach } from 'vitest';
import { searchCity } from './weatherApi';

const fetchMock = vi.fn();

afterEach(() => {
  vi.unstubAllGlobals();
  fetchMock.mockReset();
});

describe('Weather API', () => {
  it('returns a city from geocoding API', async () => {
    const city = {
      id: 524901,
      name: 'Moscow',
      country: 'Russia',
      latitude: 55.75,
      longitude: 37.62,
    };

    vi.stubGlobal('fetch', fetchMock);

    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [city],
      }),
    });

    const result = await searchCity('Moscow');

    expect(result).toEqual(city);
  });
});

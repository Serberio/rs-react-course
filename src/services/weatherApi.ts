const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';
export type City = {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  population?: number;
};
export type Weather = {
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  weather_code: number;
  wind_speed_10m: number;
};

type WeatherResponse = {
  current: Weather;
};
export type Units = 'metric' | 'imperial';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: {
    tempC: number;
    code: number;
    fetchedAt: number;
  };
  status: Status;
  error?: string;
}
type GeocodingResponse = {
  results?: City[];
};
export async function searchCity(city: string) {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Не удалось получить данные о городе');
  }

  const data: GeocodingResponse = await response.json();
  const foundCity = data.results?.[0];
  if (!foundCity) {
    throw new Error('Город не найден');
  }

  return foundCity;
}
export async function getWeather(
  latitude: number,
  longitude: number,
  units: 'metric' | 'imperial',
): Promise<Weather> {
  const temperatureUnit = units === 'metric' ? 'celsius' : 'fahrenheit';
  const windUnit = units === 'metric' ? 'kmh' : 'mph';

  const url = `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=${temperatureUnit}&wind_speed_unit=${windUnit}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Не удалось получить данные о погоде');
  }

  const data: WeatherResponse = await response.json();

  return data.current;
}

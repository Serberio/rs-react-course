import type { City, Weather, Units } from '../services/weatherApi.ts';
type WeatherCardProps = {
  city: City;
  weather: Weather;
  units: Units;
};
export function WeatherCard({ city, weather, units }: WeatherCardProps) {
  return (
    <div>
      <h2>{city.name}</h2>
      <p>Страна: {city.country}</p>
      <p>Население: {city.population?.toLocaleString('ru-RU') ?? 'Нет данных'}</p>
      <p>Широта: {city.latitude}</p>
      <p>Долгота: {city.longitude}</p>
      <hr />

      <p>
        Температура: {weather.temperature_2m}
        {units === 'imperial' ? '°F' : '°C'}
      </p>

      <p>
        Ощущается: {weather.apparent_temperature}
        {units === 'imperial' ? '°F' : '°C'}
      </p>

      <p>Влажность: {weather.relative_humidity_2m}%</p>

      <p>
        Ветер: {weather.wind_speed_10m}
        {units === 'imperial' ? ' mph' : ' км/ч'}
      </p>
    </div>
  );
}

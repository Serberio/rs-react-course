import type { City } from '../services/weatherApi.ts';
type WeatherCardProps = {
  city: City;
};
export function WeatherCard({ city }: WeatherCardProps) {
  return (
    <div>
      <h2>{city.name}</h2>
      <p>Страна: {city.country}</p>
      <p>Население: {city.population?.toLocaleString('ru-RU') ?? 'Нет данных'}</p>
      <p>Широта: {city.latitude}</p>
      <p>Долгота: {city.longitude}</p>
    </div>
  );
}

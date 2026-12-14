/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar.tsx';
import { searchCity, getWeather } from './services/weatherApi.ts';
import { WeatherCard } from './components/WeatherCard.tsx';
import type { SearchParams } from './components/SearchBar.tsx';
import type { City, Weather, SavedLocation } from './services/weatherApi.ts';
import { useLocalStorage } from './hooks/useLocalStorage.ts';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { ErrorTrigger } from './components/ErrorTrigger.tsx';

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const [cityData, setCityData] = useState<City | null>(null);
  const [weatherData, setWeatherData] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    'weatherwise-cities',
    [],
  );

  const [refreshLocation, setRefreshLocation] = useState<SavedLocation | null>(null);
  function handleSearch(params: SearchParams) {
    setLoading(true);
    setError(null);
    setCityData(null);
    setWeatherData(null);
    setSearchParams(params);
  }
  function handleSaveCity() {
    if (!cityData || !weatherData || !searchParams) return;

    const newLocation: SavedLocation = {
      id: String(cityData.id),
      name: cityData.name,
      latitude: cityData.latitude,
      longitude: cityData.longitude,
      units: searchParams.units,
      weather: {
        tempC:
          searchParams.units === 'imperial'
            ? ((weatherData.temperature_2m - 32) * 5) / 9
            : weatherData.temperature_2m,
        code: weatherData.weather_code,
        fetchedAt: Date.now(),
      },
      status: 'success',
    };

    setSavedLocations((previous) =>
      previous.some((location) => location.id === newLocation.id)
        ? previous
        : [...previous, newLocation],
    );
  }
  function handleRemoveCity(id: string) {
    setSavedLocations((previous) => previous.filter((location) => location.id !== id));
  }

  function handleRefreshCity(location: SavedLocation) {
    setSavedLocations((previous) =>
      previous.map((item) =>
        item.id === location.id ? { ...item, status: 'loading', error: undefined } : item,
      ),
    );

    setRefreshLocation(location);
  }
  useEffect(() => {
    if (!searchParams) return;

    let ignore = false;

    searchCity(searchParams.city)
      .then(async (result) => {
        if (ignore) return;

        const weather = await getWeather(result.latitude, result.longitude, searchParams.units);

        if (!ignore) {
          setCityData(result);
          setWeatherData(weather);
          setLoading(false);
        }
      })
      .catch((caughtError: unknown) => {
        if (!ignore) {
          setError(
            caughtError instanceof Error ? caughtError.message : 'Не удалось получить данные',
          );
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [searchParams]);
  useEffect(() => {
    if (!refreshLocation) return;

    let ignore = false;

    getWeather(refreshLocation.latitude, refreshLocation.longitude, refreshLocation.units)
      .then((weather) => {
        if (ignore) return;

        const updatedWeather = {
          tempC:
            refreshLocation.units === 'imperial'
              ? ((weather.temperature_2m - 32) * 5) / 9
              : weather.temperature_2m,
          code: weather.weather_code,
          fetchedAt: Date.now(),
        };

        setSavedLocations((previous) =>
          previous.map((item) =>
            item.id === refreshLocation.id
              ? {
                  ...item,
                  weather: updatedWeather,
                  status: 'success',
                }
              : item,
          ),
        );
      })
      .catch((caughtError: unknown) => {
        if (ignore) return;

        setSavedLocations((previous) =>
          previous.map((item) =>
            item.id === refreshLocation.id
              ? {
                  ...item,
                  status: 'error',
                  error:
                    caughtError instanceof Error ? caughtError.message : 'Ошибка обновления погоды',
                }
              : item,
          ),
        );
      })
      .finally(() => {
        if (!ignore) {
          setRefreshLocation(null);
        }
      });

    return () => {
      ignore = true;
    };
  }, [refreshLocation, setSavedLocations]);
  return (
    <main>
      <SearchBar onSearch={handleSearch} />
      {loading && <p>Загрузка данных...</p>}
      {error && <p role="alert">{error}</p>}
      <h1>Weather Dashboard</h1>
      <ErrorBoundary>
        {cityData && <WeatherCard city={cityData} />}
        <ErrorTrigger />
      </ErrorBoundary>

      {cityData && weatherData && (
        <button
          onClick={handleSaveCity}
          disabled={savedLocations.some((location) => location.id === String(cityData.id))}
        >
          {savedLocations.some((location) => location.id === String(cityData.id))
            ? '♥ Город сохранён'
            : '♡ Сохранить город'}
        </button>
      )}
      <h2>Мои города ({savedLocations.length})</h2>
      {savedLocations.map((location) => (
        <div key={location.id}>
          <h3>{location.name}</h3>
          {location.error && <p role="alert">{location.error}</p>}

          {location.weather && (
            <p>
              {location.units === 'metric'
                ? `${location.weather.tempC.toFixed(1)}°C`
                : `${((location.weather.tempC * 9) / 5 + 32).toFixed(1)}°F`}
            </p>
          )}
          <button onClick={() => handleRefreshCity(location)} disabled={refreshLocation !== null}>
            {location.status === 'loading' ? 'Обновление...' : '↻ Обновить'}
          </button>
          <button
            onClick={() => handleRemoveCity(location.id)}
            disabled={location.status === 'loading'}
          >
            Удалить
          </button>
        </div>
      ))}
      {weatherData && (
        <div>
          <p>Температура: {weatherData.temperature_2m}°</p>
          <p>Ощущается: {weatherData.apparent_temperature}°</p>
          <p>Влажность: {weatherData.relative_humidity_2m}%</p>
          <p>Ветер: {weatherData.wind_speed_10m}</p>
        </div>
      )}
    </main>
  );
}

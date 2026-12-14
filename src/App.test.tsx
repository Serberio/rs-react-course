import { render, screen, fireEvent } from '@testing-library/react';
import { App } from './App';

import { vi, beforeEach } from 'vitest';
import { searchCity, getWeather } from './services/weatherApi';

vi.mock('./services/weatherApi', () => ({
  searchCity: vi.fn(),
  getWeather: vi.fn(),
}));
const mockCity = {
  id: 524901,
  name: 'Moscow',
  country: 'Russia',
  latitude: 55.75,
  longitude: 37.62,
  population: 13000000,
};

const mockWeather = {
  temperature_2m: 25,
  relative_humidity_2m: 60,
  apparent_temperature: 24,
  weather_code: 0,
  wind_speed_10m: 10,
};
// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });

  it('searches for a city and displays weather', async () => {
    vi.mocked(searchCity).mockResolvedValueOnce(mockCity);
    vi.mocked(getWeather).mockResolvedValueOnce(mockWeather);

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Поиск' }));

    expect(await screen.findByText('Температура: 25°C')).toBeInTheDocument();
  });
  it('saves a city to saved locations', async () => {
    localStorage.clear();

    vi.mocked(searchCity).mockResolvedValueOnce(mockCity);
    vi.mocked(getWeather).mockResolvedValueOnce(mockWeather);

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Поиск' }));

    const saveButton = await screen.findByRole('button', {
      name: /сохранить город/iu,
    });

    fireEvent.click(saveButton);

    expect(screen.getByText('Мои города (1)')).toBeInTheDocument();
  });
  it('removes a city from saved locations', async () => {
    localStorage.clear();

    vi.mocked(searchCity).mockResolvedValueOnce(mockCity);
    vi.mocked(getWeather).mockResolvedValueOnce(mockWeather);

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Поиск' }));

    const saveButton = await screen.findByRole('button', {
      name: /сохранить город/iu,
    });

    fireEvent.click(saveButton);

    expect(screen.getByText('Мои города (1)')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(screen.getByText('Мои города (0)')).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: 'Удалить' })).not.toBeInTheDocument();
  });
  it('refreshes weather for a saved city', async () => {
    localStorage.clear();

    vi.mocked(searchCity).mockResolvedValueOnce(mockCity);
    vi.mocked(getWeather).mockResolvedValueOnce(mockWeather);

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Поиск' }));

    fireEvent.click(
      await screen.findByRole('button', {
        name: /сохранить город/iu,
      }),
    );

    expect(screen.getByText('25.0°C')).toBeInTheDocument();

    vi.mocked(getWeather).mockResolvedValueOnce({
      ...mockWeather,
      temperature_2m: 18,
    });

    fireEvent.click(screen.getByRole('button', { name: /обновить/iu }));

    expect(await screen.findByText('18.0°C')).toBeInTheDocument();

    expect(screen.queryByText('25.0°C')).not.toBeInTheDocument();
  });
  it('displays an error when city is not found', async () => {
    localStorage.clear();

    vi.mocked(searchCity).mockRejectedValueOnce(new Error('Город не найден'));

    render(<App />);

    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'UnknownCity' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Поиск' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Город не найден');

    expect(screen.queryByText('Загрузка данных...')).not.toBeInTheDocument();
  });
  it('displays Error Boundary fallback and recovers', () => {
    localStorage.clear();

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      render(<App />);

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Test Error Boundary',
        }),
      );

      expect(screen.getByText('Что-то пошло не так')).toBeInTheDocument();

      expect(consoleSpy).toHaveBeenCalled();

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Попробовать снова',
        }),
      );

      expect(screen.queryByText('Что-то пошло не так')).not.toBeInTheDocument();

      expect(
        screen.getByRole('button', {
          name: 'Test Error Boundary',
        }),
      ).toBeInTheDocument();
    } finally {
      consoleSpy.mockRestore();
    }
  });
  it('searches and saves weather in imperial units', async () => {
    localStorage.clear();

    vi.mocked(searchCity).mockResolvedValueOnce(mockCity);

    vi.mocked(getWeather).mockResolvedValueOnce({
      ...mockWeather,
      temperature_2m: 77,
    });

    render(<App />);

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'imperial' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Поиск' }));

    expect(await screen.findByText('Температура: 77°F')).toBeInTheDocument();
    expect(getWeather).toHaveBeenCalledWith(mockCity.latitude, mockCity.longitude, 'imperial');

    fireEvent.click(
      screen.getByRole('button', {
        name: /сохранить город/iu,
      }),
    );

    expect(screen.getByText('77.0°F')).toBeInTheDocument();
  });
});

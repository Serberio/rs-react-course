import { useState } from 'react';
type Units = 'metric' | 'imperial';
export type SearchParams = {
  city: string;
  units: Units;
};

type SearchBarProps = {
  onSearch: (params: SearchParams) => void;
};
export function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('Moscow');
  const [units, setUnits] = useState<Units>('metric');
  return (
    <div>
      <h3>Поиск города</h3>
      <div className="search-controls"></div>
      <input type="text" value={city} onChange={(event) => setCity(event.target.value)} />
      <select
        value={units}
        onChange={(event) => {
          const value = event.target.value;

          if (value === 'metric' || value === 'imperial') {
            setUnits(value);
          }
        }}
      >
        <option value="metric">°C</option>
        <option value="imperial">°F</option>
      </select>
      <button style={{ marginLeft: 12 }} onClick={() => onSearch({ city, units })}>
        Поиск
      </button>{' '}
    </div>
  );
}

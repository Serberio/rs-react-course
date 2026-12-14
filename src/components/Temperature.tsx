type TemperatureProps = {
  value: number;
};
export function Temperature({ value }: TemperatureProps) {
  return <h2>{value}°C</h2>;
}

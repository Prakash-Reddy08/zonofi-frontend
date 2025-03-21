export const getMetricValue = (value: number | string) =>
  Number(value) > 9 ? value : `0${value ?? 0}`;

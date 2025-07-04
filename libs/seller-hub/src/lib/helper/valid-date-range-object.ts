import { DateRangeState } from '@zonofi/zono-money-store';

export function isValidDateRangeObject(
  obj: DateRangeState
): obj is { key: string; startDate: Date; endDate: Date } {
  const isValidDate = (value: any): value is Date =>
    value instanceof Date && !isNaN(value.getTime());

  return (
    obj &&
    typeof obj.key === 'string' &&
    isValidDate(obj.startDate) &&
    isValidDate(obj.endDate)
  );
}

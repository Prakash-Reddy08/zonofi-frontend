import { DateRangeState } from '@zonofi/zono-money-store';
import moment from 'moment';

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

export function isToday(startDate: string, endDate: string): boolean {
  const start = moment(startDate).startOf('day');
  const end = moment(endDate).startOf('day');
  const today = moment().startOf('day');

  return start.isSame(today) && end.isSame(today);
}

export function isThisWeek(startDate: string, endDate: string): boolean {
  const start = moment(startDate).startOf('day');
  const end = moment(endDate).startOf('day');
  const weekStart = moment().startOf('week'); // or 'isoWeek' if your week starts on Monday
  const weekEnd = moment().endOf('week');

  return start.isSame(weekStart, 'day') && end.isSame(weekEnd, 'day');
}

export function isYesterday(startDate: string, endDate: string): boolean {
  const start = moment(startDate).startOf('day');
  const end = moment(endDate).startOf('day');
  const yesterday = moment().subtract(1, 'day').startOf('day');

  return start.isSame(yesterday) && end.isSame(yesterday);
}

export const formatToDDMMYYYY = (date: Date): string => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

export const formatDate = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const getDate = (diff: number = 0) => {
  const date = new Date();
  const diffDays = date.getDate() - diff;
  return new Date(date.setDate(diffDays));
};

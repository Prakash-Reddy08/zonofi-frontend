import { isEmpty, isUndefined } from 'lodash';

export const getValueOrNA = (value: string | undefined) =>
  value && value.trim() !== '' && value !== 'undefined' ? value : 'N.A.';

export const getValueOrEmptyDate = (dateValue: string | undefined) => {
  if (
    isEmpty(dateValue) ||
    isUndefined(dateValue) ||
    isNaN(new Date(dateValue).getTime()) ||
    dateValue === 'undefined'
  ) {
    return 'N.A.';
  }
  return dateValue;
};

import { isEmpty } from 'lodash';

export const getFormattedName = (val: string) => {
  if (isEmpty(val)) return '';

  return val
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

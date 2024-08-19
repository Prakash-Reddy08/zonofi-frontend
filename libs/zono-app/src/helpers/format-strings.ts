import { isEmpty } from 'lodash';

export const getFormattedName = (val: string) => {
  if (isEmpty(val)) return '';

  return val
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map(
      (item) => item?.[0]?.toUpperCase() + item?.slice(1).toLocaleLowerCase?.()
    )
    .join(' ');
};

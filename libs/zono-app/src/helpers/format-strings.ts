import { isEmpty } from 'lodash';

export const getFormattedName = (val: string) => {
  if (isEmpty(val)) return val;

  return val
    .trim()
    .split(' ')
    .map(
      (item) => item?.[0]?.toUpperCase() + item?.slice(1).toLocaleLowerCase?.()
    )
    .join(' ');
};

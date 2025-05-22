import { isEmpty } from 'lodash';

export const getNameInitials = (name: string): string => {
  if (!name || !name.length) return '';
  const nameSplit = name?.split(' ').filter((x) => !isEmpty(x));
  if (nameSplit.length === 0) return '';

  if (nameSplit.length === 1) {
    return nameSplit[0].substring(0, 2).toUpperCase();
  }

  return (nameSplit[0][0] + nameSplit[1][0]).toUpperCase();
};

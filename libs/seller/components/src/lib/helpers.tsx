import { isNull, isUndefined } from 'lodash';

// export const titleTruncate = (title: string, total: number) => {
//   return title && title.length > total
//     ? `${title.substring(0, total - 5)}...`
//     : title;
// };

export const isNullOrUndefined = (value: string | number | undefined) =>
  isNull(value) || isUndefined(value);

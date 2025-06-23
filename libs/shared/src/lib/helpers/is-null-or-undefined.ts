import { isNull, isUndefined } from 'lodash';

export const isNullOrUndefined = (
  value: string | number | boolean | undefined
) => isNull(value) || isUndefined(value);

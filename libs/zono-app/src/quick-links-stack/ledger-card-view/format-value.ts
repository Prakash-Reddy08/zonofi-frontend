import { getCalculatedAmount } from '@zonofi/common';

export const formatWithCrDr = (value: number) => {
  const prefix = value < 0 ? 'CR' : 'DR';
  return `${prefix} ${getCalculatedAmount(Math.abs(value).toString(), true)}`;
};

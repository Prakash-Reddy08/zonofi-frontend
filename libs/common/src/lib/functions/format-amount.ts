import { isNull, isUndefined } from 'lodash';
import { i18nService } from '@zonofi/i18n';

export const getFormattedAmount = (amt?: number | null) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    return i18nService.formatCurrency(amt);
  }
  return i18nService.getCurrencySymbol();
};

export const getCalculatedAmount = (val: string) => {
  let amount = parseFloat(val);
  const units = ['', 'K', 'M', 'B', 'T'];
  let i = 0;

  while (amount >= 1e3 && i < units.length - 1) {
    amount /= 1e3;
    i++;
  }

  return `₹${
    amount?.toString()?.includes('.')
      ? amount.toFixed(2) + units[i]
      : amount + units[i]
  }`;
};

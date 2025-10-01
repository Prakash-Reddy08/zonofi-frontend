import { isNull, isUndefined } from 'lodash';
import { i18nService } from '@zonofi/i18n';

export const getFormattedAmount = (amt?: number | null) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    return i18nService.formatCurrency(amt);
  }
  return i18nService.getCurrencySymbol();
};

export const getCalculatedAmount = (val: string | number) => {
  const amount = parseFloat((val ?? 0).toString());
  return i18nService.formatCompactCurrency(amount);
};

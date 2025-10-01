import { isNull, isUndefined } from 'lodash';
import { i18nService } from '@zonofi/i18n';

export const getFormattedAmount = (amt?: number | null) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    return i18nService.formatCurrency(amt);
  }
  return i18nService.getCurrencySymbol();
};

export const getCalculatedAmount = (val?: string | number | null) => {
  if (!isUndefined(val) && !isNull(val) && isFinite(Number(val))) {
    const amount = parseFloat(val.toString());
    return i18nService.formatCompactCurrency(amount);
  }
  return i18nService.getCurrencySymbol();
};

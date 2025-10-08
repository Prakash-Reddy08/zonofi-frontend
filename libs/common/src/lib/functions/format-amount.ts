import { isNull, isUndefined } from 'lodash';
import { i18nService } from '@zonofi/i18n';

export const getFormattedAmount = (amt?: number | null, isMajor = false) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    if (isMajor) {
      return i18nService.formatMajorCurrency(amt);
    }
    return i18nService.formatCurrency(amt);
  }
  return i18nService.getCurrencySymbol();
};

export const getCalculatedAmount = (
  val?: string | number | null,
  isMajor = false
) => {
  if (!isUndefined(val) && !isNull(val) && isFinite(Number(val))) {
    const amount = parseFloat(val.toString());
    if (isMajor) {
      return i18nService.formatMajorCurrency(amount);
    }
    return i18nService.formatCompactCurrency(amount);
  }
  return i18nService.getCurrencySymbol();
};

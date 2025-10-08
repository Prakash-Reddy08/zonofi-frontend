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
      return i18nService.formatCompactMajorCurrency(amount);
    }
    return i18nService.formatCompactCurrency(amount);
  }
  return i18nService.getCurrencySymbol();
};

export const getCurrenySign = () => {
  return i18nService.getCurrencySymbol();
};

export const toMinorCurrency = (amt?: number | null) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    return i18nService.convertToMinorCurrency(amt);
  }
  return 0;
};

export const toMajorCurrency = (amt?: number | null) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    return i18nService.convertToMajorCurrency(amt);
  }
  return 0;
};

export const isValidCurrencyAmount = (amt: string) => {
  return i18nService.isValidDecimalCurrency(amt);
};

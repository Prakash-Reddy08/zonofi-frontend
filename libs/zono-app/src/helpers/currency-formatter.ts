import _ from 'lodash';
import { Strings } from '../constants';

export const currencyFormat = Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
});
export const roundedCurrencyFormat = Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
});

export const getFormattedAmount = (amt?: number | null) => {
  if (!_.isUndefined(amt) && !_.isNull(amt) && _.isFinite(amt)) {
    if (!Number.isInteger(amt)) {
      return currencyFormat.format(amt);
    } else {
      return roundedCurrencyFormat.format(amt);
    }
  }
  return Strings.AMOUNT_RUPPES.replace('X', '0');
};

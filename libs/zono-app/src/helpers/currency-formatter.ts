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
  return Strings.RUPEE_X.replace('X', '0');
};

export const getCalculatedAmount = (val: number) => {
  let amount = parseFloat(val?.toString());
  const units = ['', 'K', 'M', 'B', 'T'];
  let i = 0;

  while (amount >= 1e3 && i < units.length - 1) {
    amount /= 1e3;
    i++;
  }

  return `₹${amount.toFixed(2) + units[i]}`;
};

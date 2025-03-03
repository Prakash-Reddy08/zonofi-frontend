import React, { useContext } from 'react';
import { globalStyles } from '../styles/global-style';
import { TogglePopUp } from '../toggle-pop-up/toggle-pop-up';
import { ThemeContext } from '../contexts/ThemeContext';
import { isNull, isUndefined } from 'lodash';

interface SummaryCurrencyValue {
  value: any;
  popupLabel: string;
}

const getCalculatedAmount = (val: string) => {
  let amount = parseFloat(val);
  const units = ['', 'K', 'M', 'B', 'T'];
  let i = 0;

  while (amount >= 1e3 && i < units.length - 1) {
    amount /= 1e3;
    i++;
  }

  return `₹${amount.toFixed(2)}${units[i]}`;
};

const getFormattedAmount = (amt?: number | null) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    return `₹${Number(amt).toLocaleString('en-US')}`;
  }
  return '₹0';
};

export const SummaryCurrencyValue: React.FC<SummaryCurrencyValue> = ({
  value,
  popupLabel,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{ ...globalStyles.flexRowAlCenter, ...globalStyles.displayFlex }}
    >
      <span
        style={{
          ...theme.fontConfig.semiBold,
        }}
        className=" seller-font-size-heading-large"
      >
        {getCalculatedAmount(value ? value?.toString() : '0')}
      </span>
      <TogglePopUp
        heading={popupLabel}
        value={getFormattedAmount(value) ?? '0'}
      />
    </div>
  );
};

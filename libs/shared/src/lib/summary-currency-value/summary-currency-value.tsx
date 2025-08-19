import React, { useContext } from 'react';
import { globalStyles } from '../styles/global-style';
import { TogglePopUp } from '../toggle-pop-up/toggle-pop-up';
import { ThemeContext } from '../contexts/ThemeContext';
import { isNull, isUndefined } from 'lodash';
import { currencyFormat, currencyFormatNotation } from '@zonofi/common';

interface SummaryCurrencyValue {
  value: any;
  popupLabel: string;
}

export function formatIndianCurrencyShort(num: number): string {
  const absoluteNum = Math.abs(num);

  let formatted = '';
  let suffix = '';

  if (absoluteNum >= 1_00_00_000) {
    // Crores
    formatted = (num / 1_00_00_000).toFixed(2);
    suffix = 'Cr';
  } else if (absoluteNum >= 1_00_000) {
    // Lakhs
    formatted = (num / 1_00_000).toFixed(2);
    suffix = 'L';
  } else if (absoluteNum >= 1_000) {
    // Thousands
    formatted = (num / 1_000).toFixed(2);
    suffix = 'K';
  } else {
    // Less than 1000
    formatted = num.toFixed(2);
  }

  return `₹${formatted}${suffix}`;
}
const getAmountFormatted = (amt?: number | null) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    return '₹' + formatIndianCurrencyShort(amt);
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
        {formatIndianCurrencyShort(value || 0)}
      </span>
      <TogglePopUp
        heading={popupLabel}
        value={value ? '₹' + value?.toString() : '0'}
      />
    </div>
  );
};

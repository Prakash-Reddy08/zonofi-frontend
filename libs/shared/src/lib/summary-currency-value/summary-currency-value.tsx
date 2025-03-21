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

const getAmountFormatted = (amt?: number | null) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    return currencyFormat.format(amt);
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
        {currencyFormatNotation?.format(value ? value?.toString() : '0')}
      </span>
      <TogglePopUp
        heading={popupLabel}
        value={getAmountFormatted(value) ?? '0'}
      />
    </div>
  );
};

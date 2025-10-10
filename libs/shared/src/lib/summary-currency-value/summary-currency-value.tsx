import React, { useContext } from 'react';
import { globalStyles } from '../styles/global-style';
import { TogglePopUp } from '../toggle-pop-up/toggle-pop-up';
import { ThemeContext } from '../contexts/ThemeContext';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';

interface SummaryCurrencyValue {
  value: any;
  popupLabel: string;
  isRupees?: boolean;
}

export const SummaryCurrencyValue: React.FC<SummaryCurrencyValue> = ({
  value,
  popupLabel,
  isRupees = true,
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
        {getCalculatedAmount(value || 0, isRupees)}
      </span>
      <TogglePopUp
        heading={popupLabel}
        value={value ? getFormattedAmount(Number(value), isRupees) : '0'}
      />
    </div>
  );
};

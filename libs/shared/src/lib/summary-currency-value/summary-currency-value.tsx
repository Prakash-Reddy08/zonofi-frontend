import React, { useContext } from 'react';
import { globalStyles } from '../styles/global-style';
import { TogglePopUp } from '../toggle-pop-up/toggle-pop-up';
import { ThemeContext } from '../contexts/ThemeContext';
import { isNull, isUndefined } from 'lodash';
import { getCalculatedAmount } from '@zonofi/common';

interface SummaryCurrencyValue {
  value: any;
  popupLabel: string;
}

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
        {getCalculatedAmount(value || 0)}
      </span>
      <TogglePopUp
        heading={popupLabel}
        value={value ? '₹' + value?.toString() : '0'}
      />
    </div>
  );
};

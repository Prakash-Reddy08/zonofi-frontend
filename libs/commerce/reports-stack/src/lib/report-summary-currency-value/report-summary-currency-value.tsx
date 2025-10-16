import React, { useContext } from 'react';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import { ThemeContext, TogglePopUp, globalStyles } from '@zonofi/shared';

export const reportSummaryCurrencyValue = (
  value: any,
  popupLabel: string,
  isMajorCurrency = false
) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      style={{ ...globalStyles.flexRowAlCenter, ...globalStyles.displayFlex }}
    >
      <div
        style={{
          ...theme.fontConfig.semiBold,
          ...globalStyles.font20,
        }}
      >
        {getCalculatedAmount(value ? value?.toString() : '0', isMajorCurrency)}
      </div>
      <TogglePopUp
        heading={popupLabel}
        value={getFormattedAmount(value, isMajorCurrency) ?? '0'}
      />
    </div>
  );
};

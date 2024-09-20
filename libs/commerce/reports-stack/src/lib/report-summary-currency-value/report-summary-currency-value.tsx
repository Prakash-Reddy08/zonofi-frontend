import React, { useContext } from 'react';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import { ThemeContext, TogglePopUp, globalStyles } from '@zonofi/shared';

export const reportSummaryCurrencyValue = (value: any, popupLabel: string) => {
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
        {getCalculatedAmount(value ? value?.toString() : '0')}
      </div>
      <TogglePopUp
        heading={popupLabel}
        value={getFormattedAmount(value) ?? '0'}
      />
    </div>
  );
};

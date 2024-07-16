import React, { useContext } from 'react';
import { ThemeContext, TogglePopUp } from '@zonofi/shared';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';

/* eslint-disable-next-line */
export interface SummaryCardProps {
  heading: string;
  value: string;
  color: string;
}

export const LedgerSummaryCard: React.FC<SummaryCardProps> = ({
  heading,
  value,
  color,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div
      style={{
        justifyContent: 'center',
        minWidth: 190,
        backgroundColor: 'white',
        borderRadius: 6,
        height: 80,
        paddingLeft: 15,
        paddingRight: 15,
        // backgroundColor: theme.enableEdit ? 'rgb(45, 47, 57)' : theme.primary,
      }}
    >
      <span
        style={{
          color: '#808285',
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
        id="summary-card-header-text"
      >
        {heading}
      </span>
      <div style={{ flexDirection: 'row', alignItems: 'center' }}>
        <span
          style={{
            display: 'flex',
            color: color,
            fontFamily: theme.fontConfig.bold.fontFamily,
            marginRight: 4,
          }}
          id="summary-card-value-text"
        >
          {heading === 'Total Orders' || heading === 'Total Invoiced Qty'
            ? value
            : Number(value) < 0
            ? `-${getCalculatedAmount(Math.abs(Number(value)).toString())}`
            : getCalculatedAmount(value)}
          {heading === 'Total Orders' ||
            (heading === 'Total Invoiced Qty' ? null : (
              <TogglePopUp
                heading={heading}
                value={getFormattedAmount(Number(value))}
              />
            ))}
        </span>
      </div>
    </div>
  );
};

export default LedgerSummaryCard;

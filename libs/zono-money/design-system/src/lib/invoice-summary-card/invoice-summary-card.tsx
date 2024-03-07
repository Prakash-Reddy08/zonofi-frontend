import React, { useContext } from 'react';
import './invoice-summary-card.scss';
import { ThemeContext, colors } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface InvoiceSummaryCardProps {}

export const InvoiceSummaryCard: React.FC<InvoiceSummaryCardProps> = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="invoice-summary-card"
      style={{ backgroundColor: theme.primary }}
    >
      <h1>Welcome to InvoiceSummaryCard!</h1>
    </div>
  );
};

const Item: React.FC<{ heading: string; value: string; color?: string }> = ({
  heading,
  value,
  color,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="item">
      <div style={{ ...theme.fontConfig.regular, color: colors.gray.primary }}>
        {heading}
      </div>
    </div>
  );
};

export default InvoiceSummaryCard;

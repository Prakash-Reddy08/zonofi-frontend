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
      <div className="row">
        <div className="column">
          <Item heading="Order Number" value="" />
          <Item heading="Invoice Number" value="" />
          <Item heading="Due In" value="" color="#EA0500" />
        </div>
        <div className="column">
          <Item heading="Total SKU’s Invoiced" value="" />
          <Item heading="Invoiced On" value="" />
          <Item heading="Amount Payable" value="" />
        </div>
      </div>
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
      <div
        style={{
          ...theme.fontConfig.regular,
          color: color || theme.text.primary,
        }}
      >
        {value}
      </div>
    </div>
  );
};

export default InvoiceSummaryCard;

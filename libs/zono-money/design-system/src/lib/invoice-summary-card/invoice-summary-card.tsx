import React, { useContext } from 'react';
import './invoice-summary-card.scss';
import { ThemeContext, colors, getFormattedAmount } from '@zonofi/shared';
import { Invoice } from '@zonofi/zono-money-store';
import moment from 'moment';

/* eslint-disable-next-line */
export interface InvoiceSummaryCardProps {
  invoiceData: Invoice;
}

export const InvoiceSummaryCard: React.FC<InvoiceSummaryCardProps> = ({
  invoiceData,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="invoice-summary-card"
      style={{ backgroundColor: theme.primary }}
    >
      <div className="row">
        <div className="column">
          <Item heading="Order Number" value="-" />
          <Item heading="Invoice Number" value={invoiceData?.docNumber} />
          <Item
            heading="Due On"
            value={moment(invoiceData?.dueDate).format('D MMM YYYY, hh:mm A')}
            color="#EA0500"
          />
        </div>
        <div className="column">
          <Item heading="Total SKU’s Invoiced" value="-" />
          <Item
            heading="Invoiced On"
            value={moment(invoiceData?.invoiceDate).format(
              'D MMM YYYY, hh:mm A'
            )}
          />
          <Item
            heading="Amount Payable"
            value={getFormattedAmount(invoiceData?.invoiceAmount)}
          />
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

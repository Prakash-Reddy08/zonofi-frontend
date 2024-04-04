import React, { useContext } from 'react';
import './review-invoice.scss';
import { ThemeContext } from '@zonofi/shared';
import { DetailsItem } from '../common';

export const ReviewInvoiceSummary: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="review-summary" style={{ background: theme.primary }}>
      <div
        style={{
          ...theme.fontConfig.regular,
          color: theme.text.primary,
          fontSize: 14,
        }}
      >
        Please settle the overdue amount to ensure smooth processing of future
        orders.
      </div>
      <div className="row">
        <div className="column">
          <DetailsItem heading="Invoices Due" value="03" />
          <DetailsItem heading="Total Over Due" value="₹18,000.00" />
        </div>
        <DetailsItem heading="Due In" value="05 Days" />
      </div>
    </div>
  );
};

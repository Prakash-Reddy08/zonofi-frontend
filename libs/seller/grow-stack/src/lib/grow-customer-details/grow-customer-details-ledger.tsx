import { getFormattedAmount } from '@zonofi/common';
import React from 'react';

export const GrowCustomerDetailsLedger: React.FC = () => {
  return (
    <div className="grow-customer-details-container grow-customer-details-ledger">
      <div className="grow-customer-details-ledger-details primary-font-semibold">
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-small">Credit Limit</span>
          <span>{getFormattedAmount(10000)}</span>
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-small">Opening Balance</span>
          <span>{getFormattedAmount(10000)}</span>
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-small">To Receive</span>
          <span>{getFormattedAmount(10000)}</span>
        </div>
      </div>
      <div className="grow-customer-details-info">
        <span className="seller-font-size-regular primary-font-semibold">
          Customer Details
        </span>
        <div className="grow-customer-details-divider" />
      </div>
    </div>
  );
};

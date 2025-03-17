import React from 'react';
import { ZoSelect } from '@zonofi/zo-components';

export const PaymentDetails: React.FC = () => {
  return (
    <div className="payment-details">
      <div className="payment-details-header">
        <span className="primary-font-semibold seller-font-size-medium">
          Payment Details
        </span>
        <span className="primary-font-regular seller-font-size-regular">
          The information below is pre-populated from the uploaded image
        </span>
      </div>
      <div className="payment-details-body">
        <ZoSelect
          title="Payment Mode"
          options={[
            {
              label: 'UPI',
              value: 'UPI',
            },
          ]}
          value={'UPI'}
          onSelectValue={() => {}}
          placeholder={''}
        />
      </div>
    </div>
  );
};

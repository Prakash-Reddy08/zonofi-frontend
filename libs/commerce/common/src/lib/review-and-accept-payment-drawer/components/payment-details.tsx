import React from 'react';
import { ZoDateTimePicker, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { ReviewAcceptFormData } from '../interface';

interface PaymentDetailsProps {
  formData: ReviewAcceptFormData;
}

export const PaymentDetails: React.FC<PaymentDetailsProps> = ({ formData }) => {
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
        <div className="payment-details-body-section">
          <ZoDateTimePicker
            label="Date and Time"
            title="Date and Time"
            onChange={() => {}}
            value={''}
            placeholder=""
          />
          <ZoInputText
            name="Amount"
            title="Amount"
            onBlur={() => {}}
            defaultValue="0"
            value={0}
            required={true}
            placeholder="4000"
          />
        </div>
        <div className="payment-details-body-section">
          <ZoInputText
            name="upi"
            title="UPI ID"
            onBlur={() => {}}
            defaultValue="0"
            value={''}
            required={true}
            placeholder="krishnamart@ybl"
          />
          <ZoInputText
            name="upr"
            title="UTR No."
            onBlur={() => {}}
            defaultValue="0"
            value={0}
            required={true}
            placeholder="TS32734829423442332"
          />
        </div>
        <ZoInputText
          name="narration"
          title="Narration"
          onBlur={() => {}}
          defaultValue=""
          value={''}
          placeholder="Enter"
          required={true}
        />
      </div>
    </div>
  );
};

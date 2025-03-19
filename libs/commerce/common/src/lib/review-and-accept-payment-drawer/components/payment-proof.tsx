import React from 'react';
import { ReviewAcceptFormData } from '../interface';

interface PaymentProofProps {
  formData: ReviewAcceptFormData;
}

export const PaymentProof: React.FC<PaymentProofProps> = ({ formData }) => {
  return (
    <div className="payment-proof">
      <div className="payment-proof-header">
        <span className="primary-font-semibold seller-font-size-medium">
          Payment Proof
        </span>
      </div>
    </div>
  );
};

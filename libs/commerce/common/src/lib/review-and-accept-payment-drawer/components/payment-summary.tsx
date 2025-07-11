import React from 'react';

interface PaymentSummaryProps {
  label: string;
  value: string;
}

export const PaymentSummary: React.FC<PaymentSummaryProps> = ({
  label,
  value,
}) => {
  return (
    <div className="payment-summary-section primary-font-regular">
      <span className="seller-font-size-small">{label}</span>
      <span className="">{value}</span>
    </div>
  );
};

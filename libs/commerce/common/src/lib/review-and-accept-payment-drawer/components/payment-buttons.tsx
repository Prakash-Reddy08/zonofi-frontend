import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface PaymentButtonsProps {
  onConfirmPayment: () => void;
  onRejectPayment: () => void;
  isConfirming: boolean;
}

export const PaymentButtons: React.FC<PaymentButtonsProps> = ({
  onConfirmPayment,
  onRejectPayment,
  isConfirming,
}) => {
  return (
    <div className="payment-details-payment-buttons">
      <ZoButton
        onClick={onRejectPayment}
        label={'Reject'}
        variant="primaryDanger"
        className="payment-details-payment-button"
      />
      <ZoButton
        onClick={onConfirmPayment}
        label={'Accept & Continue'}
        variant="primary"
        className="payment-details-payment-button"
        isLoading={isConfirming}
      />
    </div>
  );
};

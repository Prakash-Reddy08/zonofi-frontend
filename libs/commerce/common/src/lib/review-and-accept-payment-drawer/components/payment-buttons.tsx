import { SHARED_SVGS } from '@zonofi/shared';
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
        label={'Reject & Confirm'}
        variant="primaryDanger"
        className="payment-details-payment-button payment-details-payment-button-reject"
        startIcon={<img src={SHARED_SVGS.CloseWhiteIcon} />}
      />
      <ZoButton
        onClick={onConfirmPayment}
        label={'Accept & Confirm'}
        variant="primary"
        className="payment-details-payment-button payment-details-payment-button-accept"
        isLoading={isConfirming}
        startIcon={<img src={SHARED_SVGS.CheckWhiteIcon} />}
      />
    </div>
  );
};

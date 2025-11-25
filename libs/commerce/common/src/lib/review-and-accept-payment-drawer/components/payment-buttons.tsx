import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface PaymentButtonsProps {
  onConfirmPayment: () => void;
  onRejectPayment: () => void;
  isConfirming: boolean;
  isCreate: boolean;
  onUploadPayment?: () => void;
  isDisable: boolean;
}

export const PaymentButtons: React.FC<PaymentButtonsProps> = ({
  onConfirmPayment,
  onRejectPayment,
  isConfirming,
  isCreate,
  onUploadPayment,
  isDisable,
}) => {
  return isCreate ? (
    <div className="payment-details-payment-buttons">
      <ZoButton
        onClick={onUploadPayment ?? (() => {})}
        label={'Upload Payment'}
        variant="primary"
        className="payment-details-payment-button"
        isLoading={isConfirming}
        startIcon={<img src={SHARED_SVGS.UploadWhiteIcon} />}
      />
    </div>
  ) : (
    <div className="payment-details-payment-buttons">
      {isDisable ? (
        <ZoButton
          onClick={onConfirmPayment}
          style={{ width: '100%' }}
          label={'Send payment receipt'}
          isLoading={isConfirming}
          startIcon={<img src={SHARED_SVGS.CheckWhiteIcon} />}
        />
      ) : (
        <>
          <ZoButton
            onClick={onRejectPayment}
            label={'Reject'}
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
        </>
      )}
    </div>
  );
};

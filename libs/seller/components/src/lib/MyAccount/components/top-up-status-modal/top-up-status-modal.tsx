import React from 'react';
import { Player } from '@lottiefiles/react-lottie-player';
import { SHARED_LOTTIES } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import './top-up-status-modal.scss';
import { getFormattedAmount } from '@zonofi/common';

interface TopUpStatusModalProps {
  paymentSuccess: boolean;
  closeModal: () => void;
  onClickSuccess: () => void;
  selectedMessageAmount: string;
  selectedOrderAmount: string;
  retryPayment: () => void;
}

export const TopUpStatusModal: React.FC<TopUpStatusModalProps> = ({
  paymentSuccess,
  closeModal,
  onClickSuccess,
  selectedMessageAmount,
  selectedOrderAmount,
  retryPayment,
}) => {
  return (
    <div className="top-up-status-modal">
      <div className="top-up-status-modal-body">
        {paymentSuccess ? (
          <Player
            src={SHARED_LOTTIES.TopUpSuccessLottie}
            loop
            autoplay
            className="top-up-status-modal-body-animation"
          />
        ) : (
          <Player
            src={SHARED_LOTTIES.TopUpFailureLottie}
            autoplay
            loop
            className="top-up-status-modal-body-animation"
          />
        )}
        <div className="top-up-status-modal-body-content">
          <div className="top-up-status-modal-body-content-text">
            <span className="top-up-status-modal-body-content-text-heading primary-font-semibold">
              {paymentSuccess ? 'Payment Success' : 'Payment Failure'}
            </span>
            {/* <span className="top-up-status-modal-body-content-text-subheading primary-font-regular">
              {paymentSuccess
                ? `Top-up successful: ${getFormattedAmount(
                    Number(selectedOrderAmount ?? 0)
                  )} Order Credits and ${getFormattedAmount(
                    Number(selectedMessageAmount ?? 0)
                  )} Message Credits added.`
                : 'Top up failed due to insufficient balance'}
            </span> */}
          </div>
          {paymentSuccess ? (
            <ZoButton label="Ok, done" onClick={() => onClickSuccess()} />
          ) : (
            <div className="top-up-status-modal-body-content-buttons">
              <ZoButton
                label="Close"
                onClick={() => closeModal()}
                className="close-btn"
              />
              <ZoButton
                label="Retry Payment"
                onClick={() => retryPayment()}
                className="retry-payment-btn"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

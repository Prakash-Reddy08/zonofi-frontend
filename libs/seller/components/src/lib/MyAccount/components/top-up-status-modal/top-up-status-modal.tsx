import React from 'react';
import { Player } from '@lottiefiles/react-lottie-player';
import { SHARED_LOTTIES } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import './top-up-status-modal.scss';
import { getFormattedAmount } from '@zonofi/common';

interface TopUpStatusModalProps {
  paymentSuccess: boolean;
  closeModal: () => void;
  selectedMessageAmount: string;
  selectedOrderAmount: string;
}

export const TopUpStatusModal: React.FC<TopUpStatusModalProps> = ({
  paymentSuccess,
  closeModal,
  selectedMessageAmount,
  selectedOrderAmount,
}) => {
  return (
    <div className="top-up-status-modal">
      <div className="top-up-status-modal-body">
        <Player
          src={
            paymentSuccess
              ? SHARED_LOTTIES.TopUpSuccessLottie
              : SHARED_LOTTIES.TopUpFailureLottie
          }
          autoplay
          className="top-up-status-modal-body-animation"
        />
        <div className="top-up-status-modal-body-content">
          <div className="top-up-status-modal-body-content-text">
            <span className="top-up-status-modal-body-content-text-heading primary-font-semibold">
              {paymentSuccess ? 'Payment Success' : 'Payment Failure'}
            </span>
            <span className="top-up-status-modal-body-content-text-subheading primary-font-regular">
              {paymentSuccess
                ? `Top-up successful: ${getFormattedAmount(
                    Number(selectedOrderAmount ?? 0)
                  )} Order Credits and ${getFormattedAmount(
                    Number(selectedMessageAmount ?? 0)
                  )} Message Credits added.`
                : 'Top up failed due to insufficient balance'}
            </span>
          </div>
          {paymentSuccess ? (
            <ZoButton label="Ok, done" onClick={() => closeModal()} />
          ) : (
            <div className="top-up-status-modal-body-content-buttons">
              <ZoButton
                label="Close"
                onClick={() => closeModal()}
                className="close-btn"
              />
              <ZoButton
                label="Retry Payment"
                onClick={() => closeModal()}
                className="retry-payment-btn"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

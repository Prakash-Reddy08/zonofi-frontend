import React from 'react';
import './top-up-payment-loader.scss';
import { SHARED_GIFS } from '@zonofi/shared';

export const TopUpPaymentLoader: React.FC = () => {
  return (
    <div className="top-up-payment-loader">
      <div className="top-up-payment-loader-body">
        <img
          src={SHARED_GIFS.LoadingAnimationGif}
          alt="loading"
          height={'120px'}
          width={'120px'}
        />
        <div className="top-up-payment-loader-body-text">
          <span className="top-up-payment-loader-body-heading primary-font-semibold">
            Processing your payment
          </span>
          <span className="top-up-payment-loader-body-subheading primary-font-regular">
            Please wait a while we securely process your payment.
          </span>
          <span className="top-up-payment-loader-body-subheading primary-font-regular">
            Do not refresh or close the window.
          </span>
          <span className="top-up-payment-loader-body-subheading primary-font-regular">
            This may take a few seconds.
          </span>
        </div>
      </div>
    </div>
  );
};

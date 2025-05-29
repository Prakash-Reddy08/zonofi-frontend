import React from 'react';
import './identify-customer.scss';

interface IdentifyCustomerBannerProps {
  onIdentify: () => void;
}

export const IdentifyCustomerBanner: React.FC<IdentifyCustomerBannerProps> = ({
  onIdentify,
}) => {
  return (
    <div className="identify-customer-banner">
      <span className="identify-customer-banner__text primary-font-regular">
        Identify this customer
      </span>
      <button
        className="identify-customer-banner__button primary-font-semibold"
        onClick={onIdentify}
      >
        Identify
      </button>
    </div>
  );
};

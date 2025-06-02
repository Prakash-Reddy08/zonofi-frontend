import React from 'react';
import './identify-customer.scss';
import { SHARED_SVGS } from '@zonofi/shared';

interface IdentifyCustomerButtonProps {
  onClick: () => void;
}

export const IdentifyCustomerButton: React.FC<IdentifyCustomerButtonProps> = ({
  onClick,
}) => (
  <button className="identify-customer-btn" onClick={onClick}>
    <span className="identify-customer-btn__icon">
      <SHARED_SVGS.AddMember />
    </span>
    <span className="primary-font-semibold">Identify Customer</span>
  </button>
);

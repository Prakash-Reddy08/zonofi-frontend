import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface PaymentProofToggleProps {
  onClick: () => void;
  isOpen: boolean;
}

export const PaymentProofToggle: React.FC<PaymentProofToggleProps> = ({
  onClick,
  isOpen,
}) => {
  return (
    <div className="payment-proof-toggle" onClick={onClick}>
      <img
        src={!isOpen ? SHARED_SVGS.ToggleOpen : SHARED_SVGS.ToggleClose}
        alt=""
      />
    </div>
  );
};

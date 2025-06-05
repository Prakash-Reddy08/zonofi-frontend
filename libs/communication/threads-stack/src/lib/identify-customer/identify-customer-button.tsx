import React from 'react';
import './identify-customer.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';

interface IdentifyCustomerButtonProps {
  onClick: () => void;
}

export const IdentifyCustomerButton: React.FC<IdentifyCustomerButtonProps> = ({
  onClick,
}) => {
  return (
    <ZoButton
      onClick={onClick}
      label={'Identify Customer'}
      size="small"
      startIcon={<SHARED_SVGS.AddMember />}
      className="identify-customer-btn primary-font-semibold"
    />
  );
};

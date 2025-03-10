import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface AddBankDetailsDrawerHeaderProps {
  onClose: () => void;
}

export const AddBankDetailsDrawerHeader: React.FC<
  AddBankDetailsDrawerHeaderProps
> = ({ onClose }) => {
  return (
    <div className="add-bank-details-drawer-header">
      <span className="add-bank-details-drawer-header-text primary-font-semibold">
        Add Bank Account
      </span>
      <SHARED_SVGS.CloseGrey
        onClick={onClose}
        className="add-bank-details-drawer-header-close"
      />
    </div>
  );
};

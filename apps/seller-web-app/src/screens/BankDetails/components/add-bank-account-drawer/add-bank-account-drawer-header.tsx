import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface AddBankAccountDrawerHeaderProps {
  onClose: () => void;
}

export const AddBankAccountDrawerHeader: React.FC<
  AddBankAccountDrawerHeaderProps
> = ({ onClose }) => {
  return (
    <div className="add-bank-account-drawer-header">
      <span className="add-bank-account-drawer-header-text primary-font-semibold">
        Add Bank Account
      </span>
      <SHARED_SVGS.CloseGrey
        onClick={onClose}
        className="add-bank-account-drawer-header-close"
      />
    </div>
  );
};

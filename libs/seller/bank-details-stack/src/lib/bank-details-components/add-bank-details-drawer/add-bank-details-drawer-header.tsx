import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface AddBankDetailsDrawerHeaderProps {
  onClose: () => void;
  editDetails: {
    id: string;
    editType: 'bankAccount' | 'upiId';
  };
}

export const AddBankDetailsDrawerHeader: React.FC<
  AddBankDetailsDrawerHeaderProps
> = ({ onClose, editDetails }) => {
  return (
    <div className="add-bank-details-drawer-header">
      <span className="add-bank-details-drawer-header-text primary-font-semibold">
        {editDetails?.id
          ? editDetails?.editType === 'bankAccount'
            ? 'Edit Bank Account'
            : 'Edit UPI ID'
          : 'Add Account'}
      </span>
      <SHARED_SVGS.CloseGrey
        onClick={onClose}
        className="add-bank-details-drawer-header-close"
      />
    </div>
  );
};

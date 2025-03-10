import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface AddBankDetailsDrawerFooterProps {
  onClick: () => void;
  isDisabled: boolean;
}

export const AddBankDetailsDrawerFooter: React.FC<
  AddBankDetailsDrawerFooterProps
> = ({ onClick, isDisabled }) => {
  return (
    <div className="add-bank-details-drawer-footer">
      <ZoButton
        onClick={!isDisabled && onClick}
        className={`add-bank-details-drawer-footer-btn ${
          isDisabled ? 'btn-disabled' : ''
        } primary-font-regular`}
        label="Add Account"
        disabled={isDisabled}
      />
    </div>
  );
};

import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface AddBankAccountDrawerFooterProps {
  onClick: () => void;
  isDisabled: boolean;
}

export const AddBankAccountDrawerFooter: React.FC<
  AddBankAccountDrawerFooterProps
> = ({ onClick, isDisabled }) => {
  return (
    <div className="add-bank-account-drawer-footer">
      <ZoButton
        onClick={!isDisabled && onClick}
        className={`add-bank-account-drawer-footer-btn ${
          isDisabled ? 'btn-disabled' : ''
        } primary-font-regular`}
        label="Add Account"
        disabled={isDisabled}
      />
    </div>
  );
};

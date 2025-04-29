import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface AddBankDetailsDrawerFooterProps {
  onClick: () => void;
  btnText: string;
}

export const AddBankDetailsDrawerFooter: React.FC<
  AddBankDetailsDrawerFooterProps
> = ({ onClick, btnText }) => {
  return (
    <div className="add-bank-details-drawer-footer">
      <ZoButton
        onClick={onClick}
        className="add-bank-details-drawer-footer-btn primary-font-regular"
        label={btnText}
      />
    </div>
  );
};

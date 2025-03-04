import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface AddUpiIdDrawerFooterProps {
  isDisabled: boolean;
  onSubmit: () => void;
}

export const AddUpiIdDrawerFooter: React.FC<AddUpiIdDrawerFooterProps> = ({
  isDisabled,
  onSubmit,
}) => {
  return (
    <div className="add-upi-id-drawer-footer">
      <ZoButton
        onClick={!isDisabled && onSubmit}
        className={`add-upi-id-drawer-footer-btn ${
          isDisabled ? 'disabled-btn' : ''
        }`}
        label="Add UPI"
        disabled={isDisabled}
      />
    </div>
  );
};

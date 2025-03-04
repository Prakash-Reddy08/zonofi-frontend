import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface AddUpiIdDrawerHeaderProps {
  onClose: () => void;
}

export const AddUpiIdDrawerHeader: React.FC<AddUpiIdDrawerHeaderProps> = ({
  onClose,
}) => {
  return (
    <div className="add-upi-id-drawer-header">
      <span className="add-upi-id-drawer-header-text primary-font-semibold">
        Add Upi Id
      </span>
      <SHARED_SVGS.CloseGrey
        onClick={onClose}
        className="app-upi-id-drawer-header-close"
      />
    </div>
  );
};

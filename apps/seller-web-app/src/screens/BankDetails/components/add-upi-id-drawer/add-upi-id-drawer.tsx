import React from 'react';
import './add-upi-id-drawer.scss';
import { AddUpiIdDrawerHeader } from './add-upi-id-drawer-header';
import { AddUpiIdDrawerBody } from './add-upi-id-drawer-body';
import { AddUpiIdDrawerFooter } from './add-upi-id-drawer-footer';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { AddUpiIdsErrors, UpiIds } from '../../hooks/interface';

interface AddUpiIdDrawerProps {
  open: boolean;
  isDisabled: boolean;
  onSubmit: () => void;
  closeDrawer: () => void;
  companyName: string;
  addUpiIdsData: UpiIds;
  onQRCodeImageUpload: () => void;
  addUpiIdsErrors: AddUpiIdsErrors;
  handleUpiIdsChange: (field: keyof UpiIds, any) => void;
}

export const AddUpiIdDrawer: React.FC<AddUpiIdDrawerProps> = ({
  open,
  isDisabled,
  onSubmit,
  closeDrawer,
  companyName,
  addUpiIdsData,
  addUpiIdsErrors,
  onQRCodeImageUpload,
  handleUpiIdsChange,
}) => {
  return (
    <DrawerWrapper open={open} onClose={closeDrawer} width="25%">
      <div className="add-upi-id-drawer">
        <AddUpiIdDrawerHeader onClose={closeDrawer} />
        <AddUpiIdDrawerBody
          companyName={companyName}
          addUpiIdsData={addUpiIdsData}
          addUpiIdsErrors={addUpiIdsErrors}
          onQRCodeImageUpload={onQRCodeImageUpload}
          handleUpiIdsChange={handleUpiIdsChange}
        />
        <AddUpiIdDrawerFooter isDisabled={isDisabled} onSubmit={onSubmit} />
      </div>
    </DrawerWrapper>
  );
};

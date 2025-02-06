import React from 'react';
import './add-upi-id-drawer.scss';
import { AddUpiIdDrawerHeader } from './add-upi-id-drawer-header';
import { AddUpiIdDrawerBody } from './add-upi-id-drawer-body';
import { AddUpiIdDrawerFooter } from './add-upi-id-drawer-footer';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { UpiIds } from '../../hooks/interface';

interface AddUpiIdDrawerProps {
  open: boolean;
  isDisabled: boolean;
  onSubmit: () => void;
  closeDrawer: () => void;
  companyName: string;
  setAddUpiIdsData: React.Dispatch<React.SetStateAction<UpiIds>>;
  addUpiIdsData: UpiIds;
  onQRCodeImageUpload: () => void;
}

export const AddUpiIdDrawer: React.FC<AddUpiIdDrawerProps> = ({
  open,
  isDisabled,
  onSubmit,
  closeDrawer,
  companyName,
  addUpiIdsData,
  setAddUpiIdsData,
  onQRCodeImageUpload,
}) => {
  return (
    <DrawerWrapper open={open} onClose={closeDrawer} width="25%">
      <div className="add-upi-id-drawer">
        <AddUpiIdDrawerHeader onClose={closeDrawer} />
        <AddUpiIdDrawerBody
          companyName={companyName}
          setAddUpiIdsData={setAddUpiIdsData}
          addUpiIdsData={addUpiIdsData}
          onQRCodeImageUpload={onQRCodeImageUpload}
        />
        <AddUpiIdDrawerFooter isDisabled={isDisabled} onSubmit={onSubmit} />
      </div>
    </DrawerWrapper>
  );
};

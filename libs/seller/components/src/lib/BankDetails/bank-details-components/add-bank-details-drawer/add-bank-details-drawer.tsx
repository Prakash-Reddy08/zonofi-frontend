import React from 'react';
import './add-bank-details-drawer.scss';
import {
  AddBankDetailsErrors,
  AddUpiIdsErrors,
  BankDetails,
  UpiIds,
} from '../common/interface';
import { AddBankDetailsDrawerHeader } from './add-bank-details-drawer-header';
import { AddBankDetailsDrawerBody } from './add-bank-details-drawer-body';
import { AddBankDetailsDrawerFooter } from './add-bank-details-drawer-footer';
import { Drawer } from '@mui/material';
import { useAddBankDetailsDrawer } from '../hooks/use-add-bank-details-drawer';

interface AddBankDetailsDrawerProps {
  open: boolean;
  isDisabled: boolean;
  onSubmit: () => void;
  closeDrawer: () => void;
  companyName: string;
  addBankDetailsData: BankDetails;
  addBankDetailsErrors: AddBankDetailsErrors;
  handleBankDetailsChange: (
    field: keyof BankDetails,
    value: string | boolean
  ) => void;
  addUpiIdsData: UpiIds;
  onQRCodeImageUpload: () => void;
  addUpiIdsErrors: AddUpiIdsErrors;
  handleUpiIdsChange: (field: keyof UpiIds, any) => void;
  addBankAccountDrawerOpen: boolean;
  addUpiIdDrawerOpen: boolean;
  dropdownItems: {
    text: string;
    icon: string;
    onClick: () => void;
  }[];
  isDropdownOpen: boolean;
  onDropdownClick: () => void;
}

export const AddBankDetailsDrawer: React.FC<AddBankDetailsDrawerProps> = ({
  open,
  isDisabled,
  onSubmit,
  closeDrawer,
  companyName,
  addBankDetailsData,
  addBankDetailsErrors,
  handleBankDetailsChange,
  addUpiIdsData,
  addUpiIdsErrors,
  onQRCodeImageUpload,
  handleUpiIdsChange,
  addBankAccountDrawerOpen,
  addUpiIdDrawerOpen,
  dropdownItems,
  isDropdownOpen,
  onDropdownClick,
}) => {
  // const {
  //   addBankDetailsData,
  //   addBankDetailsErrors,
  //   handleBankDetailsChange,
  //   addUpiIdsData,
  //   addUpiIdsErrors,
  //   onQRCodeImageUpload,
  //   handleUpiIdsChange,
  //   addBankAccountDrawerOpen,
  //   addUpiIdDrawerOpen,
  //   dropdownItems,
  //   isDropdownOpen,
  //   onDropdownClick,
  // } = useAddBankDetailsDrawer();
  return (
    <Drawer
      open={open}
      onClose={closeDrawer}
      anchor="right"
      PaperProps={{
        sx: {
          width: '25%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
      id="chat-drawer-root"
      disableEscapeKeyDown
    >
      <AddBankDetailsDrawerHeader onClose={closeDrawer} />
      <AddBankDetailsDrawerBody
        companyName={companyName}
        addBankDetailsData={addBankDetailsData}
        addBankDetailsErrors={addBankDetailsErrors}
        handleBankDetailsChange={handleBankDetailsChange}
        addUpiIdsData={addUpiIdsData}
        addUpiIdsErrors={addUpiIdsErrors}
        onQRCodeImageUpload={onQRCodeImageUpload}
        handleUpiIdsChange={handleUpiIdsChange}
        addBankAccountDrawerOpen={addBankAccountDrawerOpen}
        addUpiIdDrawerOpen={addUpiIdDrawerOpen}
        dropdownItems={dropdownItems}
        isDropdownOpen={isDropdownOpen}
        onDropdownClick={onDropdownClick}
      />
      <AddBankDetailsDrawerFooter onClick={onSubmit} isDisabled={!isDisabled} />
    </Drawer>
  );
};

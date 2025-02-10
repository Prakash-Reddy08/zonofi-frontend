import { Drawer } from '@mui/material';
import React from 'react';
import { AddBankAccountDrawerBody } from './add-bank-account-drawer-body';
import './add-bank-account-drawer.scss';
import { AddBankAccountDrawerHeader } from './add-bank-account-drawer-header';
import { AddBankAccountDrawerFooter } from './add-bank-account-drawer-footer';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { BankDetails } from '../../hooks/interface';

interface AddBankAccountDrawerProps {
  open: boolean;
  isDisabled: boolean;
  onSubmit: () => void;
  closeDrawer: () => void;
  companyName: string;
  addBankDetailsData: BankDetails;
  handleBankDetailsChange: (
    field: keyof BankDetails,
    value: string | boolean
  ) => void;
}

export const AddBankAccountDrawer: React.FC<AddBankAccountDrawerProps> = ({
  open,
  isDisabled,
  onSubmit,
  closeDrawer,
  companyName,
  addBankDetailsData,
  handleBankDetailsChange,
}) => {
  return (
    <DrawerWrapper open={open} onClose={closeDrawer} width="25%">
      <AddBankAccountDrawerHeader onClose={closeDrawer} />
      <AddBankAccountDrawerBody
        companyName={companyName}
        addBankDetailsData={addBankDetailsData}
        handleBankDetailsChange={handleBankDetailsChange}
      />
      <AddBankAccountDrawerFooter onClick={onSubmit} isDisabled={isDisabled} />
    </DrawerWrapper>
  );
};

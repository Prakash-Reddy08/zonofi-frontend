import React from 'react';
import './add-bank-details-drawer.scss';
import { AddBankDetailsDrawerHeader } from './add-bank-details-drawer-header';
import { AddBankDetailsDrawerBody } from './add-bank-details-drawer-body';
import { AddBankDetailsDrawerFooter } from './add-bank-details-drawer-footer';
import { Drawer } from '@mui/material';
import { useAddBankDetailsDrawer } from '../hooks/use-add-bank-details-drawer';

interface AddBankDetailsDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  companyName: string;
  onSubmit: () => void;
  isEditingDetails: boolean;
  isBankAccountEdit: boolean;
  isUpiIdEdit: boolean;
  bankAccountsEditDetails: any;
  upiIdEditingDetails: any;
  editId: string;
}

export const AddBankDetailsDrawer: React.FC<AddBankDetailsDrawerProps> = ({
  open,
  closeDrawer,
  companyName,
  onSubmit,
  isEditingDetails,
  isBankAccountEdit,
  isUpiIdEdit,
  bankAccountsEditDetails,
  upiIdEditingDetails,
  editId,
}) => {
  const {
    selectedItem,
    onAddBankDetails,
    addBankDetailsData,
    addBankDetailsErrors,
    handleBankDetailsChange,
    addUpiIdsData,
    addUpiIdsErrors,
    onQRCodeImageUpload,
    handleUpiIdsChange,
    addBankAccountDrawerOpen,
    addUpiIdDrawerOpen,
    isAddBankDetailsAllowed,
    dropdownItems,
    isDropdownOpen,
    onDropdownClick,
    resetState,
    isPaymentAdviseChecked,
    paymentAdviseClick,
    isPaymentRemindersChecked,
    paymentReminderClick,
    cfaOptions,
    selectedCfaOptions,
    handleCfaSelection,
  } = useAddBankDetailsDrawer({
    isEditingDetails,
    isBankAccountEdit,
    isUpiIdEdit,
    bankAccountsEditDetails,
    upiIdEditingDetails,
    editId,
  });
  return (
    <Drawer
      open={open}
      onClose={() => {
        closeDrawer();
        resetState();
      }}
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
      <AddBankDetailsDrawerHeader
        onClose={() => {
          closeDrawer();
          resetState();
        }}
      />
      <AddBankDetailsDrawerBody
        selectedItem={selectedItem}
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
        isPaymentAdviseChecked={isPaymentAdviseChecked}
        paymentAdviseClick={paymentAdviseClick}
        isPaymentRemindersChecked={isPaymentRemindersChecked}
        paymentReminderClick={paymentReminderClick}
        cfaOptions={cfaOptions}
        selectedCfaOptions={selectedCfaOptions}
        handleCfaSelection={handleCfaSelection}
      />
      <AddBankDetailsDrawerFooter
        onClick={async () => {
          try {
            const response = await onAddBankDetails();
            if (response) {
              onSubmit();
              closeDrawer();
            }
          } catch (error) {
            console.error('Error adding bank details:', error);
          }
        }}
        isDisabled={!isAddBankDetailsAllowed}
      />
    </Drawer>
  );
};

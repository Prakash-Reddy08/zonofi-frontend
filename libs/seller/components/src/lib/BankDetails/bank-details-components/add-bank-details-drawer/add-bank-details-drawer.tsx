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
  isBankAccountEdit?: boolean;
  isUpiIdEdit?: boolean;
  bankAccountsEditDetails?: any;
  upiIdEditingDetails?: any;
  editId: string;
  setSuccessToast?: React.Dispatch<
    React.SetStateAction<{
      toastMessage: string;
      isSuccess: boolean;
    }>
  >;
  editDetails?: {
    id: string;
    editType: 'bankAccount' | 'upiId';
  };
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
  editDetails,
  setSuccessToast,
}) => {
  const {
    selectedItem,
    setSelectedItem,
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
    dropdownItems,
    isDropdownOpen,
    onDropdownClick,
    resetState,
    isPaymentAdviseChecked,
    paymentAdviseClick,
    isPaymentRemindersChecked,
    paymentReminderClick,
    cfaOptions,
    selectedCfaOption,
    setSelectedCfaOption,
  } = useAddBankDetailsDrawer({
    isEditingDetails,
    isBankAccountEdit,
    isUpiIdEdit,
    bankAccountsEditDetails,
    upiIdEditingDetails,
    editId,
    editDetails,
    setSuccessToast,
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
        setSelectedItem={setSelectedItem}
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
        selectedCfaOption={selectedCfaOption}
        setSelectedCfaOption={setSelectedCfaOption}
      />
      <AddBankDetailsDrawerFooter
        onClick={async () => {
          try {
            console.log('upi id click');
            const response = await onAddBankDetails();
            if (response) {
              onSubmit();
              closeDrawer();
            }
          } catch (error) {
            console.error('Error adding bank details:', error);
          }
        }}
        btnText={`${
          isEditingDetails
            ? 'Save Changes'
            : addBankAccountDrawerOpen
            ? 'Add Account'
            : 'Add UPI'
        }`}
      />
    </Drawer>
  );
};

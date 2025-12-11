import React from 'react';
import './add-bank-details-drawer.scss';
import { AddBankDetailsDrawerHeader } from './add-bank-details-drawer-header';
import { AddBankDetailsDrawerBody } from './add-bank-details-drawer-body';
import { AddBankDetailsDrawerFooter } from './add-bank-details-drawer-footer';
import { Drawer } from '@mui/material';
import { useAddBankDetailsDrawer } from '../hooks/use-add-bank-details-drawer';
import { Toast, ToastType } from '@zonofi/seller-design-system';

interface AddBankDetailsDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  companyName?: string;
  onSubmit: () => void;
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
  onSubmit,
  editDetails,
  setSuccessToast,
}) => {
  const {
    drawerOpen,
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
    closeDropdown,
    onDropdownClick,
    paymentAdviseClick,
    paymentReminderClick,
    cfaOptions,
    selectedCfaOption,
    setSelectedCfaOption,
    onCloseAddBankDetailsDrawer,
    companyName,
    toastMsg,
    setToastMsg,
  } = useAddBankDetailsDrawer({
    open,
    editDetails,
    setSuccessToast,
    onSubmit,
    closeDrawer,
  });
  return (
    <Drawer
      open={drawerOpen}
      onClose={() => {
        closeDrawer();
        onCloseAddBankDetailsDrawer();
      }}
      anchor="right"
      PaperProps={{
        sx: {
          maxWidth: '430px',
          minWidth: '380px',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
      id="chat-drawer-root"
      disableEscapeKeyDown
    >
      <AddBankDetailsDrawerHeader
        editDetails={editDetails}
        onClose={() => {
          onCloseAddBankDetailsDrawer();
          closeDrawer();
          onCloseAddBankDetailsDrawer();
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
        editDetails={editDetails}
        paymentAdviseClick={paymentAdviseClick}
        paymentReminderClick={paymentReminderClick}
        cfaOptions={cfaOptions}
        selectedCfaOption={selectedCfaOption}
        setSelectedCfaOption={setSelectedCfaOption}
        closeDropdown={closeDropdown}
      />
      <AddBankDetailsDrawerFooter
        onClick={onAddBankDetails}
        btnText={`${
          editDetails?.id
            ? 'Save Changes'
            : addBankAccountDrawerOpen
              ? 'Add Account'
              : 'Add UPI'
        }`}
      />
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({
            toast: false,
            toastType: ToastType.ERROR,
            title: '',
            msg: '',
            extraComponents: null,
          })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </Drawer>
  );
};

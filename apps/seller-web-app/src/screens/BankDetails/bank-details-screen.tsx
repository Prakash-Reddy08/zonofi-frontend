import React from 'react';
import './bank-details-screen.scss';
import { BankDetailsHeader } from './components/bank-details/bank-details-header';
import { BankDetailsBankAccounts } from './components/bank-details/bank-details-bank-accounts';
import { BankDetailsUpiIds } from './components/bank-details/bank-details-upi-ids';
import { useBankDetailsScreen } from './hooks/use-bank-details-screen';
import { AddBankAccountDrawer } from './components/add-bank-account-drawer/add-bank-account-drawer';
import { AddUpiIdDrawer } from './components/add-upi-id-drawer/add-upi-id-drawer';
import { ToastMessage } from './components/shared/toast-message';

export const BankDetailsScreen: React.FC = () => {
  const {
    dropdownItems,
    onButtonClick,
    isDropdownOpen,
    showToastMessage,
    toastMessage,
    addBankAccountDrawerOpen,
    handleBankDetailsChange,
    onCloseAddbankAccount,
    isAddBankAccountAllowed,
    onAddBankAccountDetails,
    addBankDetailsData,
    onCloseAddUpiId,
    onAddUpiIdDetails,
    handleUpiIdsChange,
    addUpiIdDrawerOpen,
    isAddUpiIdAllowed,
    addUpiIdsData,
    onQRCodeImageUpload,
    bankAccountsData,
    bankAccountsTableColumns,
    upiIdsTableColumns,
  } = useBankDetailsScreen();
  return (
    <div className="bank-details-screen">
      <BankDetailsHeader
        isDropdownOpen={isDropdownOpen}
        dropdownItems={dropdownItems}
        onButtonClick={onButtonClick}
      />
      <div className="bank-details-screen-tables">
        <BankDetailsBankAccounts
          columns={bankAccountsTableColumns}
          data={bankAccountsData}
        />
        <BankDetailsUpiIds columns={upiIdsTableColumns} />
      </div>
      <AddBankAccountDrawer
        open={addBankAccountDrawerOpen}
        closeDrawer={onCloseAddbankAccount}
        companyName={'Sridhar Enterprises'}
        onSubmit={onAddBankAccountDetails}
        isDisabled={!isAddBankAccountAllowed}
        addBankDetailsData={addBankDetailsData}
        handleBankDetailsChange={handleBankDetailsChange}
      />
      <AddUpiIdDrawer
        open={addUpiIdDrawerOpen}
        closeDrawer={onCloseAddUpiId}
        companyName={'Sridhar Enterprises'}
        onSubmit={onAddUpiIdDetails}
        isDisabled={!isAddUpiIdAllowed}
        addUpiIdsData={addUpiIdsData}
        onQRCodeImageUpload={onQRCodeImageUpload}
        handleUpiIdsChange={handleUpiIdsChange}
      />
      {showToastMessage && <ToastMessage toastMessage={toastMessage} />}
    </div>
  );
};

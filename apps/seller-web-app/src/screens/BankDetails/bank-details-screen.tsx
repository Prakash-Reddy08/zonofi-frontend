import React from 'react';
import './bank-details-screen.scss';
import { BankDetailsHeader } from './components/bank-details/bank-details-header';
import { BankDetailsBankAccounts } from './components/bank-details/bank-details-bank-accounts';
import { BankDetailsUpiIds } from './components/bank-details/bank-details-upi-ids';
import { useBankDetailsScreen } from './hooks/use-bank-details-screen';
import { AddBankAccountDrawer } from './components/add-bank-account-drawer/add-bank-account-drawer';
import { AddUpiIdDrawer } from './components/add-upi-id-drawer/add-upi-id-drawer';
import { ZoToast } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

export const BankDetailsScreen: React.FC = () => {
  const {
    dropdownItems,
    onButtonClick,
    isDropdownOpen,
    showToastMessage,
    toastMessage,
    isAdditionScuccess,
    addBankAccountDrawerOpen,
    handleBankDetailsChange,
    onCloseAddbankAccount,
    isAddBankAccountAllowed,
    onAddBankAccountDetails,
    addBankDetailsData,
    addBankDetailsErrors,
    onCloseAddUpiId,
    onAddUpiIdDetails,
    handleUpiIdsChange,
    addUpiIdDrawerOpen,
    isAddUpiIdAllowed,
    addUpiIdsData,
    addUpiIdsErrors,
    onQRCodeImageUpload,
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
        <BankDetailsBankAccounts columns={bankAccountsTableColumns} data={[]} />
        <BankDetailsUpiIds columns={upiIdsTableColumns} />
      </div>
      <AddBankAccountDrawer
        open={addBankAccountDrawerOpen}
        closeDrawer={onCloseAddbankAccount}
        companyName={'Sridhar Enterprises'}
        onSubmit={onAddBankAccountDetails}
        isDisabled={!isAddBankAccountAllowed}
        addBankDetailsData={addBankDetailsData}
        addBankDetailsErrors={addBankDetailsErrors}
        handleBankDetailsChange={handleBankDetailsChange}
      />
      <AddUpiIdDrawer
        open={addUpiIdDrawerOpen}
        closeDrawer={onCloseAddUpiId}
        companyName={'Sridhar Enterprises'}
        onSubmit={onAddUpiIdDetails}
        isDisabled={!isAddUpiIdAllowed}
        addUpiIdsData={addUpiIdsData}
        addUpiIdsErrors={addUpiIdsErrors}
        onQRCodeImageUpload={onQRCodeImageUpload}
        handleUpiIdsChange={handleUpiIdsChange}
      />
      <ZoToast
        displayToast={showToastMessage}
        toastMessage={toastMessage}
        startAdornment={isAdditionScuccess ? <SHARED_SVGS.VerificationSuccess /> : <SHARED_SVGS.RejectCross />}
      />
    </div>
  );
};

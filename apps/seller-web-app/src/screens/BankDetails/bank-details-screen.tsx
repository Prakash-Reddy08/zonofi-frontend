import React from 'react';
import './bank-details-screen.scss';
import { BankDetailsHeader } from './components/bank-details/bank-details-header';
import { BankDetailsBankAccounts } from './components/bank-details/bank-details-bank-accounts';
import { BankDetailsUpiIds } from './components/bank-details/bank-details-upi-ids';
import { useBankDetailsScreen } from './hooks/use-bank-details-screen';
import { ZoToast } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import { ActionsMenu, AddBankDetailsDrawer } from '@zonofi/seller-components';

export const BankDetailsScreen: React.FC = () => {
  const {
    dropdownItems,
    onButtonClick,
    onEditClick,
    onDeleteClick,
    onDropdownClick,
    isDropdownOpen,
    showToastMessage,
    toastMessage,
    isAdditionScuccess,
    data,
    addBankDetailsDrawerOpen,
    addBankAccountDrawerOpen,
    handleBankDetailsChange,
    // onCloseAddbankAccount,
    onCloseAddBankDetailsDrawer,
    // isAddBankAccountAllowed,
    isAddBankDetailsAllowed,
    // onAddBankAccountDetails,
    onAddBankDetails,
    addBankDetailsData,
    addBankDetailsErrors,
    // onCloseAddUpiId,
    // onAddUpiIdDetails,
    handleUpiIdsChange,
    addUpiIdDrawerOpen,
    // isAddUpiIdAllowed,
    addUpiIdsData,
    addUpiIdsErrors,
    onQRCodeImageUpload,
    bankAccountsTableColumns,
    upiIdsTableColumns,
  } = useBankDetailsScreen();

  const getBankAccountsData = (data: any) => {
    return data?.map((item, index) => {
      console.log('item: ', item);
      return {
        sNo: index + 1,
        bankName: item?.bankName,
        accountNumber: item?.accountNumber,
        accountHolderName: item?.accountHolderName,
        ifscCode: item?.IFSCCode,
        actions: (
          <ActionsMenu
            onEditClick={() => onEditClick(item?.id)}
            onDeleteClick={() => onDeleteClick(item?.id)}
          />
        ),
      };
    });
  };

  const getUpiIdsData = (data: any) => {
    return data?.map((item, index) => {
      return {
        sNo: index + 1,
        upiId: item?.upiId,
        phoneNumber: item?.mobileNo,
        upiHolderName: item?.upiAccountHolderName,
        actions: (
          <ActionsMenu
            onEditClick={() => onEditClick(item?.id)}
            onDeleteClick={() => onDeleteClick(item?.id)}
          />
        ),
      };
    });
  };
  return (
    <div className="bank-details-screen">
      <BankDetailsHeader onButtonClick={onButtonClick} />
      <div className="bank-details-screen-tables">
        <BankDetailsBankAccounts
          columns={bankAccountsTableColumns}
          data={getBankAccountsData(data?.bankAccounts) || []}
        />
        <BankDetailsUpiIds
          columns={upiIdsTableColumns}
          data={getUpiIdsData(data?.upiAccounts) || []}
        />
      </div>
      <AddBankDetailsDrawer
        open={addBankDetailsDrawerOpen}
        closeDrawer={onCloseAddBankDetailsDrawer}
        companyName={'Sridhar Enterprises'}
        onSubmit={onAddBankDetails}
        isDisabled={!isAddBankDetailsAllowed}
        addBankDetailsData={addBankDetailsData}
        addBankDetailsErrors={addBankDetailsErrors}
        handleBankDetailsChange={handleBankDetailsChange}
        dropdownItems={dropdownItems}
        isDropdownOpen={isDropdownOpen}
        onDropdownClick={onDropdownClick}
        addUpiIdsData={addUpiIdsData}
        addUpiIdsErrors={addUpiIdsErrors}
        onQRCodeImageUpload={onQRCodeImageUpload}
        handleUpiIdsChange={handleUpiIdsChange}
        addBankAccountDrawerOpen={addBankAccountDrawerOpen}
        addUpiIdDrawerOpen={addUpiIdDrawerOpen}
      />
      <ZoToast
        displayToast={showToastMessage}
        toastMessage={toastMessage}
        startAdornment={
          isAdditionScuccess ? (
            <SHARED_SVGS.VerificationSuccess />
          ) : (
            <SHARED_SVGS.RejectCross />
          )
        }
      />
    </div>
  );
};

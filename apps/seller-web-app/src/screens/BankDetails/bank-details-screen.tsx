import React from 'react';
import './bank-details-screen.scss';
import { useBankDetailsScreen } from './hooks/use-bank-details-screen';
import { ZoToast } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  ActionsMenu,
  AddBankDetailsDrawer,
  BankDetailsBankAccounts,
  BankDetailsScreenHeader,
  BankDetailsUpiIds,
} from '@zonofi/seller-components';

export const BankDetailsScreen: React.FC = () => {
  const {
    areAccountsBeingFetched,
    onButtonClick,
    closeDrawer,
    isDrawerOpen,
    isEditingDetails,
    editId,
    getAccountsDetails,
    onDeleteBankAccountClick,
    onDeleteUpiIdClick,
    data,
    bankAccountsTableColumns,
    upiIdsTableColumns,
    companyName,
    successToast,
    setSuccessToast,
    editDetails,
    onEditClick,
  } = useBankDetailsScreen();

  const getBankAccountsData = (data: any) => {
    return data?.map((item, index) => {
      const maskAccountNumber = (accountNumber: string): string => {
        if (!accountNumber || accountNumber.length < 4) return accountNumber; // Handle edge cases
        return '*'.repeat(accountNumber.length - 4) + accountNumber.slice(-4);
      };

      return {
        sNo: index + 1,
        bankName: item?.bankName,
        accountNumber: maskAccountNumber(item?.accountNumber),
        accountHolderName: item?.accountHolderName,
        ifscCode: item?.ifscCode,
        actions: (
          <ActionsMenu
            onEditClick={() => onEditClick(item?.id, 'bankAccount')}
            onDeleteClick={() => {
              onDeleteBankAccountClick(item?.id);
            }}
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
            onEditClick={() => onEditClick(item?.id, 'upiId')}
            onDeleteClick={() => {
              onDeleteUpiIdClick(item?.id);
            }}
          />
        ),
      };
    });
  };

  return (
    <div className="bank-details-screen">
      <BankDetailsScreenHeader
        onButtonClick={() => {
          onButtonClick();
          setSuccessToast({
            toastMessage: '',
            isSuccess: false,
          });
        }}
      />
      <div className="bank-details-screen-tables">
        <BankDetailsBankAccounts
          columns={bankAccountsTableColumns}
          data={getBankAccountsData(data?.bankAccounts) || []}
          areAccountsBeingFetched={areAccountsBeingFetched}
        />
        <BankDetailsUpiIds
          columns={upiIdsTableColumns}
          data={getUpiIdsData(data?.upiAccounts) || []}
          areAccountsBeingFetched={areAccountsBeingFetched}
        />
      </div>
      {isDrawerOpen && (
        <AddBankDetailsDrawer
          open={isDrawerOpen}
          closeDrawer={closeDrawer}
          companyName={companyName}
          onSubmit={getAccountsDetails}
          isEditingDetails={isEditingDetails}
          editId={editId}
          editDetails={editDetails}
          setSuccessToast={setSuccessToast}
        />
      )}
      <ZoToast
        displayToast={successToast.isSuccess}
        toastMessage={successToast.toastMessage}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
    </div>
  );
};

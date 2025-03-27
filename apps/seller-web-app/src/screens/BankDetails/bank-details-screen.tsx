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
    getAccountsDetails,
    onDeleteBankAccountClick,
    onDeleteUpiIdClick,
    data,
    cfaData,
    bankAccountsTableColumns,
    upiIdsTableColumns,
    successToast,
    setSuccessToast,
    editDetails,
    onEditClick,
  } = useBankDetailsScreen();

  const getBankAccountsData = (data: any) => {
    return data?.map((item, index) => {
      const cfaLocation = cfaData?.find((cfa: any) => {
        return cfa?.fulfillmentLocationCode === item?.cfaCode;
      });
      return {
        sNo: index + 1,
        bankName: item?.bankName,
        accountNumber: item?.accountNumber,
        accountHolderName: item?.accountHolderName,
        ifscCode: item?.ifscCode,
        cfa: cfaLocation?.supplierName ?? 'All',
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
      const cfaLocation = cfaData?.find((cfa: any) => {
        return cfa?.fulfillmentLocationCode === item?.cfaCode;
      });
      return {
        sNo: index + 1,
        upiId: item?.upiId,
        phoneNumber: `+91 ${item?.mobileNo}`,
        upiHolderName: item?.upiAccountHolderName,
        cfa: cfaLocation?.supplierName ?? 'All',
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

  const onOpenDrawer = () => {
    onButtonClick();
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
          onOpenDrawer={onOpenDrawer}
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
          onSubmit={getAccountsDetails}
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

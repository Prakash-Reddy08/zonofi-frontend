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
    onButtonClick,
    closeDrawer,
    isDrawerOpen,
    isEditingDetails,
    isBankAccountEdit,
    isUpiIdEdit,
    editId,
    getAccountsDetails,
    onBankAccountEditClick,
    onUpiIdEditClick,
    bankAccountsEditDetails,
    upiIdEditingDetails,
    onDeleteBankAccountClick,
    onDeleteUpiIdClick,
    data,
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
            onEditClick={() => {
              onBankAccountEditClick(item?.id);
            }}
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
            onEditClick={() => {
              onUpiIdEditClick(item?.id);
            }}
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
      {isDrawerOpen && (
        <AddBankDetailsDrawer
          open={isDrawerOpen}
          closeDrawer={closeDrawer}
          companyName={'Sridhar Enterprises'}
          onSubmit={getAccountsDetails}
          isEditingDetails={isEditingDetails}
          isBankAccountEdit={isBankAccountEdit}
          isUpiIdEdit={isUpiIdEdit}
          bankAccountsEditDetails={bankAccountsEditDetails}
          upiIdEditingDetails={upiIdEditingDetails}
          editId={editId}
        />
      )}
      {/* <ZoToast
        displayToast={showToastMessage}
        toastMessage={toastMessage}
        startAdornment={
          isAdditionScuccess ? (
            <SHARED_SVGS.VerificationSuccess />
          ) : (
            <SHARED_SVGS.RejectCross />
          )
        }
      /> */}
    </div>
  );
};

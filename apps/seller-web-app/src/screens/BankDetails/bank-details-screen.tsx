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
  SettingsTag,
} from '@zonofi/bank-details-stack';
import { PaymentNotificationtype } from '@zonofi/seller-rtk-store';
import { CreateGroupDrawer } from '@zonofi/seller-components';

export const BankDetailsScreen: React.FC = () => {
  const {
    areAccountsBeingFetched,
    bankHealthMsg,
    upiHealthMsg,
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

  const [bankSettings, setBankSettings] =
    React.useState<PaymentNotificationtype>(null);
  const [upiSettings, setUpiSettings] =
    React.useState<PaymentNotificationtype>(null);

  const onOpenDrawer = () => {
    onButtonClick();
  };

  const getBankAccountsData = (data: any) => {
    let newBankSetting: PaymentNotificationtype | null = null;

    const accounts = data?.map((item, index) => {
      if (item?.paymentNotificationtype) {
        if (newBankSetting === null) {
          newBankSetting = item.paymentNotificationtype;
        } else if (newBankSetting !== item.paymentNotificationtype) {
          newBankSetting = PaymentNotificationtype.All;
        }
      }
      const cfaLocation = cfaData?.find((cfa: any) => {
        return cfa?.fulfillmentLocationCode === item?.cfaCode;
      });
      return {
        sNo: index + 1,
        bankName: item?.bankName,
        accountNumber: (
          <SettingsTag
            paymentNotificationtype={item?.paymentNotificationtype}
            text={item?.accountNumber}
          />
        ),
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
    setBankSettings(newBankSetting);
    return accounts;
  };

  const getUpiIdsData = (data: any) => {
    let newUpiSetting: PaymentNotificationtype | null = null;

    const accounts = data?.map((item, index) => {
      if (item?.paymentNotificationtype) {
        if (newUpiSetting === null) {
          newUpiSetting = item.paymentNotificationtype;
        } else if (newUpiSetting !== item.paymentNotificationtype) {
          newUpiSetting = PaymentNotificationtype.All;
        }
      }
      const cfaLocation = cfaData?.find((cfa: any) => {
        return cfa?.fulfillmentLocationCode === item?.cfaCode;
      });
      return {
        sNo: index + 1,
        upiId: item?.upiId,
        phoneNumber: (
          <SettingsTag
            paymentNotificationtype={item?.paymentNotificationtype}
            text={`+${item?.mobileNo}`}
          />
        ),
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
    setUpiSettings(newUpiSetting);
    return accounts;
  };

  const bankAccountsData = React.useMemo(
    () => getBankAccountsData(data?.bankAccounts),
    [data]
  );
  const upiIdsData = React.useMemo(
    () => getUpiIdsData(data?.upiAccounts),
    [data]
  );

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
          data={bankAccountsData || []}
          areAccountsBeingFetched={areAccountsBeingFetched}
          bankHealthMsg={bankHealthMsg}
          bankSettings={bankSettings}
          onOpenDrawer={onOpenDrawer}
        />
        <BankDetailsUpiIds
          columns={upiIdsTableColumns}
          data={upiIdsData || []}
          areAccountsBeingFetched={areAccountsBeingFetched}
          upiHealthMsg={upiHealthMsg}
          upiSettings={upiSettings}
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
      <CreateGroupDrawer open={true} onClose={() => {}} />
      <ZoToast
        displayToast={successToast.isSuccess}
        toastMessage={successToast.toastMessage}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
    </div>
  );
};

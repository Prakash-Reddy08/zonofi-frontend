import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import {
  AddBankDetailsErrors,
  AddUpiIdsErrors,
  BankDetails,
  UpiIds,
} from '../common/interface';
import { PaymentNotificationtype } from '@zonofi/seller-rtk-store';

interface AddBankAccountDrawerBodyUseForProps {
  paymentAdviseClick: () => void;
  paymentReminderClick: () => void;
  addBankDetailsData: BankDetails;
  addUpiIdsData: UpiIds;
  addBankDetailsErrors: AddBankDetailsErrors;
  addUpiIdsErrors: AddUpiIdsErrors;
}

export const AddBankAccountDrawerBodyUseFor: React.FC<
  AddBankAccountDrawerBodyUseForProps
> = ({
  paymentAdviseClick,
  paymentReminderClick,
  addBankDetailsData,
  addUpiIdsData,
  addBankDetailsErrors,
  addUpiIdsErrors,
}) => {
  return (
    <div className="add-bank-account-drawer-body-usefor">
      <span className="add-bank-account-drawer-body-usefor-text primary-font-regular">
        Use these details for
      </span>
      <div className="add-bank-account-drawer-body-usefor-item">
        <img
          className="add-bank-account-drawer-body-usefor-item-checkbox"
          src={
            addBankDetailsData.paymentNotificationtype ===
              PaymentNotificationtype.GeneratePaymentNotification ||
            addBankDetailsData.paymentNotificationtype ===
              PaymentNotificationtype.All ||
            addUpiIdsData.paymentNotificationtype ===
              PaymentNotificationtype.GeneratePaymentNotification ||
            addUpiIdsData.paymentNotificationtype ===
              PaymentNotificationtype.All
              ? SHARED_SVGS.CheckedCheckboxNew
              : SHARED_SVGS.DefaultCheckboxNew
          }
          alt=""
          onClick={() => {
            paymentAdviseClick();
          }}
        />
        <div className="add-bank-account-drawer-body-usefor-item-text">
          <span className="primary-text primary-font-regular">
            Generate Payment Advise
          </span>
          <span className="secondary-text primary-font-regular">
            Use bank details while generating the payment advise
          </span>
        </div>
      </div>
      <div className="add-bank-account-drawer-body-usefor-item">
        <img
          className="add-bank-account-drawer-body-usefor-item-checkbox"
          src={
            addBankDetailsData.paymentNotificationtype ===
              PaymentNotificationtype.PaymentReminders ||
            addBankDetailsData.paymentNotificationtype ===
              PaymentNotificationtype.All ||
            addUpiIdsData.paymentNotificationtype ===
              PaymentNotificationtype.PaymentReminders ||
            addUpiIdsData.paymentNotificationtype ===
              PaymentNotificationtype.All
              ? SHARED_SVGS.CheckedCheckboxNew
              : SHARED_SVGS.DefaultCheckboxNew
          }
          alt=""
          onClick={() => {
            paymentReminderClick();
          }}
        />
        <div className="add-bank-account-drawer-body-usefor-item-text">
          <span className="primary-text primary-font-regular">
            Payment Reminders
          </span>
          <span className="secondary-text primary-font-regular">
            Use bank details while generating the payment Reminders
          </span>
        </div>
      </div>
      {addBankDetailsErrors.paymentNotificationtype.error &&
        !addBankDetailsErrors.paymentNotificationtype.success && (
          <div className="add-bank-account-drawer-body-usefor-error">
            <img src={SHARED_SVGS.InputInfoError} alt="" />
            <span className="primary-font-regular seller-font-size-small">
              {addBankDetailsErrors.paymentNotificationtype.error}
            </span>
          </div>
        )}
      {addUpiIdsErrors.paymentNotificationtype.error &&
        !addBankDetailsErrors.paymentNotificationtype.success && (
          <div className="add-bank-account-drawer-body-usefor-error">
            <img src={SHARED_SVGS.InputInfoError} alt="" />
            <span className="primary-font-regular seller-font-size-small">
              {addUpiIdsErrors.paymentNotificationtype.error}
            </span>
          </div>
        )}
    </div>
  );
};

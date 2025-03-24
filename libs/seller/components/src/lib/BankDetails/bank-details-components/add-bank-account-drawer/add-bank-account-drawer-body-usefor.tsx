import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { BankDetails, UpiIds } from '../common/interface';
import { PaymentNotificationtype } from '@zonofi/seller-rtk-store';

interface AddBankAccountDrawerBodyUseForProps {
  paymentAdviseClick: () => void;
  paymentReminderClick: () => void;
  addBankDetailsData: BankDetails;
  addUpiIdsData: UpiIds;
}

export const AddBankAccountDrawerBodyUseFor: React.FC<
  AddBankAccountDrawerBodyUseForProps
> = ({
  paymentAdviseClick,
  paymentReminderClick,
  addBankDetailsData,
  addUpiIdsData,
}) => {
  return (
    <div className="add-bank-account-drawer-body-usefor">
      <span className="add-bank-account-drawer-body-usefor-text primary-font-regular">
        Use these details for<span style={{ color: 'red' }}>*</span>
      </span>
      <div className="add-bank-account-drawer-body-usefor-item">
        <img
          className="add-bank-account-drawer-body-usefor-item-checkbox"
          src={
            addBankDetailsData.notificationType ===
              PaymentNotificationtype.GeneratePaymentNotification ||
            addBankDetailsData.notificationType ===
              PaymentNotificationtype.All ||
            addUpiIdsData.notificationType ===
              PaymentNotificationtype.GeneratePaymentNotification ||
            addUpiIdsData.notificationType === PaymentNotificationtype.All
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
            addBankDetailsData.notificationType ===
              PaymentNotificationtype.PaymentReminders ||
            addBankDetailsData.notificationType ===
              PaymentNotificationtype.All ||
            addUpiIdsData.notificationType ===
              PaymentNotificationtype.PaymentReminders ||
            addUpiIdsData.notificationType === PaymentNotificationtype.All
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
    </div>
  );
};

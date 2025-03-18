import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { BankDetails } from '../common/interface';
import { PaymentNotificationtype } from '@zonofi/seller-rtk-store';

interface AddBankAccountDrawerBodyUseForProps {
  isPaymentAdviseChecked: boolean;
  paymentAdviseClick: () => void;
  isPaymentRemindersChecked: boolean;
  paymentReminderClick: () => void;
  handleBankDetailsChange: (
    field: keyof BankDetails,
    value: string | boolean
  ) => void;
}

export const AddBankAccountDrawerBodyUseFor: React.FC<
  AddBankAccountDrawerBodyUseForProps
> = ({
  isPaymentAdviseChecked,
  paymentAdviseClick,
  isPaymentRemindersChecked,
  paymentReminderClick,
  handleBankDetailsChange,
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
            isPaymentAdviseChecked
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
            isPaymentRemindersChecked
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

import { PaymentNotificationtype } from '@zonofi/seller-rtk-store';
import React from 'react';
import './settings-tag.scss';

interface SettingsTagProps {
  paymentNotificationtype: PaymentNotificationtype;
  text: string;
}

export const SettingsTag: React.FC<SettingsTagProps> = ({
  paymentNotificationtype,
  text,
}) => {
  return (
    <div className="settings-tag">
      <span className="primary-font-regular">{text}</span>
      {paymentNotificationtype && (
        <div className="settings-tag-content">
          {(paymentNotificationtype ===
            PaymentNotificationtype.GeneratePaymentNotification ||
            paymentNotificationtype === PaymentNotificationtype.All) && (
            <div className="settings-tag-content-notification seller-font-size-small">
              Payment Advise
            </div>
          )}
          {(paymentNotificationtype ===
            PaymentNotificationtype.PaymentReminders ||
            paymentNotificationtype === PaymentNotificationtype.All) && (
            <div className="settings-tag-content-advise seller-font-size-small">
              Payment Reminders
            </div>
          )}
        </div>
      )}
    </div>
  );
};

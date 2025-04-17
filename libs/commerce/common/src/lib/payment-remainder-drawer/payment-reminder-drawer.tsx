import { Drawer } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { PaymentReminders } from './payment-reminders';
import './payment-reminder-drawer.scss';
import { SelectPaymentReceiver } from './select-payment-receiver';
import { ZoButton } from '@zonofi/zo-components';

interface PaymentReminderDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const PaymentReminderDrawer: React.FC<PaymentReminderDrawerProps> = ({
  open,
  onClose,
}) => {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          minWidth: '650px',
          maxWidth: '700px',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      <div className="payment-reminder-drawer primary-font-regular">
        <div className="payment-reminder-drawer-header">
          <div className="payment-reminder-drawer-header-left">
            <span className="payment-reminder-drawer-header-left-text primary-font-semibold">
              Set Payment Reminder
            </span>
          </div>
          <div className="payment-reminder-drawer-header-right">
            <div
              className="payment-reminder-drawer-header-right-close"
              onClick={onClose}
            >
              <img src={SHARED_SVGS.closeBlackIcon} alt="" />
            </div>
          </div>
        </div>
        <div className="payment-reminder-drawer-body">
          <PaymentReminders />
          <SelectPaymentReceiver />
        </div>
        <div className="payment-reminder-drawer-footer">
          <ZoButton
            onClick={() => {}}
            label={'Cancel'}
            startIcon={<img src={SHARED_SVGS.CloseRed} />}
            className="payment-reminder-drawer-footer-cancel"
          />
          <ZoButton
            onClick={() => {}}
            label={'Save'}
            startIcon={<img src={SHARED_SVGS.CheckWhiteIcon} />}
            className="payment-reminder-drawer-footer-save"
          />
        </div>
      </div>
    </Drawer>
  );
};

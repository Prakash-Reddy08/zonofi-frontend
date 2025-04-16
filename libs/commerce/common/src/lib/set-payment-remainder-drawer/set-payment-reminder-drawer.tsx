import { Drawer } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { PaymentReminders } from './payment-reminders';
import './set-payment-reminder-drawer.scss';
import { SelectPaymentReceiver } from './select-payment-receiver';
import { ZoButton } from '@zonofi/zo-components';

interface SetPaymentReminderDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const SetPaymentReminderDrawer: React.FC<
  SetPaymentReminderDrawerProps
> = ({ open, onClose }) => {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          minWidth: '570px',
          maxWidth: '600px',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      <div className="set-payment-reminder-drawer primary-font-regular">
        <div className="set-payment-reminder-drawer-header">
          <div className="set-payment-reminder-drawer-header-left">
            <span className="set-payment-reminder-drawer-header-left-text primary-font-semibold">
              Set Payment Reminder
            </span>
          </div>
          <div className="set-payment-reminder-drawer-header-right">
            <div
              className="set-payment-reminder-drawer-header-right-close"
              onClick={onClose}
            >
              <img src={SHARED_SVGS.closeBlackIcon} alt="" />
            </div>
          </div>
        </div>
        <div className="set-payment-reminder-drawer-body">
          <PaymentReminders />
          <SelectPaymentReceiver />
        </div>
        <div className="set-payment-reminder-drawer-footer">
          <ZoButton
            onClick={() => {}}
            label={'Cancel'}
            startIcon={<img src={SHARED_SVGS.CloseRed} />}
            className="set-payment-reminder-drawer-footer-cancel"
          />
          <ZoButton
            onClick={() => {}}
            label={'Save'}
            startIcon={<img src={SHARED_SVGS.CheckWhiteIcon} />}
            className="set-payment-reminder-drawer-footer-save"
          />
        </div>
      </div>
    </Drawer>
  );
};

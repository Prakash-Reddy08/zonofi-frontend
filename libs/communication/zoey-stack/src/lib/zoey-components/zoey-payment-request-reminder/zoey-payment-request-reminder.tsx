import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import './zoey-payment-request-reminder.scss';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ZoeyActionButton } from '../zoey-action-button/zoey-action-button';

interface ZoeyPaymentRequestReminderProps {
  todaysDues: string;
  pastDues: string;
  todayDueAmount: string;
  pastDueAmount: string;
}

export const ZoeyPaymentRequestReminder: React.FC<
  ZoeyPaymentRequestReminderProps
> = ({ todaysDues, pastDues, pastDueAmount, todayDueAmount }) => {
  const theme = useContext(ThemeContext).theme;
  return (
    <div className="zoey-payment-request-reminder comms-message-bubble-text">
      <span style={theme.fontConfig.regular}>Reminder</span>
      <span style={theme.fontConfig.bold}>
        🔔 Collect Payments for Due & Overdue Invoices
      </span>
      <span style={theme.fontConfig.bold}>
        📅 Today's Due: {todaysDues} invoices, with an outstanding amount{' '}
        {todayDueAmount}.
      </span>
      <span style={theme.fontConfig.bold}>
        ⏰ Over Due: {pastDues} invoices ,with a total outstanding of{' '}
        {pastDueAmount}.
      </span>
      <span style={theme.fontConfig.regular}>
        Good time to remind your customers. Simple reminders keep your cash flow
        healthy!
      </span>
      <br />
      <ZoeyActionButton
        btnText="Send Reminder"
        btnIcon={<COMMS_SVGS.Airplane />}
      />
    </div>
  );
};

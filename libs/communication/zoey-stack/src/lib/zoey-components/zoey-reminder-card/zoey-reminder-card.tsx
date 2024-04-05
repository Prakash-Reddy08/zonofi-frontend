import React, { useContext } from 'react';
import { ThemeContext, ZoeyMessageType } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ZoeyActionButton } from '../../zoey-components';
import './zoey-reminder-card.scss';

interface PaymentRequestData {
  todaysDues: string;
  pastDues: string;
  todayDueAmount: string;
  pastDueAmount: string;
}

interface ZoeyReminderCardProps {
  type: ZoeyMessageType;
  data: PaymentRequestData;
}

export const ZoeyReminderCard: React.FC<ZoeyReminderCardProps> = ({
  type,
  data,
}) => {
  const theme = useContext(ThemeContext).theme;

  switch (type) {
    case ZoeyMessageType.PAYMENT_REQUEST_REMINDER:
      return (
        <div className="zoey-reminder-card comms-message-bubble-text">
          <span style={theme.fontConfig.regular}>Reminder</span>
          <span style={theme.fontConfig.bold}>
            🔔 Collect Payments for Due & Overdue Invoices
          </span>
          <span style={theme.fontConfig.bold}>
            📅 Today's Due: {data?.todaysDues} invoices, with an outstanding
            amount {data?.todayDueAmount}.
          </span>
          <span style={theme.fontConfig.bold}>
            ⏰ Over Due: {data?.pastDues} invoices ,with a total outstanding of{' '}
            {data?.pastDueAmount}.
          </span>
          <span style={theme.fontConfig.regular}>
            Good time to remind your customers. Simple reminders keep your cash
            flow healthy!
          </span>
          <br />
          <ZoeyActionButton
            btnText="Send Reminder"
            btnIcon={<COMMS_SVGS.Airplane />}
          />
        </div>
      );
    default:
      return null;
  }
};

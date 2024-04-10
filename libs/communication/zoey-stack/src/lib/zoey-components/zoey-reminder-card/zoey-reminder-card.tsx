import React, { useContext } from 'react';
import { ThemeContext, ZoeyMessageType } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ZoeyActionButton } from '../../zoey-components';
import './zoey-reminder-card.scss';
import { dispatch, updateZoeyScreen } from '@zonofi/seller-rtk-store';

interface ZoeyReminderCardData {
  todaysDues?: string;
  pastDues?: string;
  todayDueAmount?: string;
  pastDueAmount?: string;

  todayPendingOrderToBeConfirmed?: string;
  pastPendingOrdersToBeConfirmed?: string;

  todayPendingOrdersToBeInvoiced?: string;
  pastPendingOrdersToBeInvoiced?: string;

  todayIncompleteOrders?: string;
  pastIncompleteOrders?: string;
}

interface ZoeyReminderCardProps {
  type: ZoeyMessageType;
  data: ZoeyReminderCardData;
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
          <div className="zoey-reminder-card-btns">
            <ZoeyActionButton
              btnText="Send Payment Request"
              btnIcon={<COMMS_SVGS.Airplane />}
              onClick={() => {
                dispatch(updateZoeyScreen('pendingInvoices'));
              }}
            />
          </div>
        </div>
      );
    case ZoeyMessageType.CONFIRM_ORDER_REMINDER:
      return (
        <div className="zoey-reminder-card comms-message-bubble-text">
          <span style={theme.fontConfig.regular}>Reminder</span>
          <span style={theme.fontConfig.bold}>
            🔔 Confirm - Submitted Orders
          </span>
          <span style={theme.fontConfig.regular}>
            🆕 New: You have {data?.todayPendingOrderToBeConfirmed} orders
            pending confirmation from yesterday.
          </span>
          <span style={theme.fontConfig.regular}>
            📊 Weekly Summary: {data?.pastPendingOrdersToBeConfirmed} orders
            that need to be confirmed from last week.
          </span>
          <span style={theme.fontConfig.regular}>
            Let's review these orders and get them moving so you can fulfil them
            faster.
          </span>
          <br />
          <div className="zoey-reminder-card-btns">
            <ZoeyActionButton
              btnText="View Orders"
              btnIcon={<COMMS_SVGS.Airplane />}
            />
            <ZoeyActionButton
              btnText="Send Reminder"
              btnIcon={<COMMS_SVGS.Airplane />}
            />
          </div>
        </div>
      );
    case ZoeyMessageType.CREATE_INVOICE_REMINDER:
      return (
        <div className="zoey-reminder-card comms-message-bubble-text">
          <span style={theme.fontConfig.regular}>Reminder</span>
          <span style={theme.fontConfig.bold}>🔔 Bill - Confirmed Orders</span>
          <span style={theme.fontConfig.regular}>
            🆕 New : {data?.todayPendingOrdersToBeInvoiced} orders ready to be
            invoiced from yesterday.
          </span>
          <span style={theme.fontConfig.regular}>
            📊 Weekly Summary: {data?.pastPendingOrdersToBeInvoiced} orders
            total that need to be invoiced from the last week.
          </span>
          <span style={theme.fontConfig.regular}>
            Let's get these invoices created so you can get payments faster.
          </span>
          <br />
          <div className="zoey-reminder-card-btns">
            <ZoeyActionButton
              btnText="View Orders"
              btnIcon={<COMMS_SVGS.Airplane />}
            />
            <ZoeyActionButton
              btnText="Send Reminder"
              btnIcon={<COMMS_SVGS.Airplane />}
            />
          </div>
        </div>
      );
    case ZoeyMessageType.COMPLETE_ORDER_REMINDER:
      return (
        <div className="zoey-reminder-card comms-message-bubble-text">
          <span style={theme.fontConfig.regular}>Reminder</span>
          <span style={theme.fontConfig.bold}>
            🔔 Remind customers to complete orders
          </span>
          <span style={theme.fontConfig.regular}>
            🆕New: {data?.todayIncompleteOrders} orders are in Draft status from
            yesterday
          </span>
          <span style={theme.fontConfig.regular}>
            📊Weekly Summary: {data?.pastIncompleteOrders} orders total that are
            in Draft status from the last week.
          </span>
          <span style={theme.fontConfig.regular}>
            Good time to remind your customers to process the Orders.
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

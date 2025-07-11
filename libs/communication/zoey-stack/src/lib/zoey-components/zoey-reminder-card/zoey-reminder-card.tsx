import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ZoeyActionButton } from '../../zoey-components';
import './zoey-reminder-card.scss';
import {
  dispatch,
  updateActiveZoAIMessageData,
  updateChatActionDrawer,
  updateZoeyOrderStatus,
  updateZoeyScreen,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, MessageType } from '@zonofi/common';

interface ZoeyReminderCardProps {
  type: MessageType;
  messageText: string;
  data?: any;
}

export const ZoeyReminderCard: React.FC<ZoeyReminderCardProps> = ({
  type,
  messageText,
  data,
}) => {
  const theme = useContext(ThemeContext).theme;

  const lines = messageText?.split('\n') || [];

  const getActionButtons = () => {
    switch (type) {
      case MessageType.ZOEY_INVOICE_REPORT:
        return (
          <div className="zoey-reminder-card-btns">
            <ZoeyActionButton
              btnText="View Invoices"
              btnIcon={<COMMS_SVGS.AirplaneOutline />}
              onClick={() => {
                dispatch(updateActiveZoAIMessageData(data));
                dispatch(updateZoeyScreen('pendingInvoices'));
                dispatch(
                  updateChatActionDrawer({
                    open: false,
                    type: ChatActionType.SEND_PAYMENT_REQUEST,
                  })
                );
              }}
            />
          </div>
        );
      case MessageType.ZOEY_ORDER_REPORT:
        return (
          <div className="zoey-reminder-card-btns">
            <ZoeyActionButton
              btnText="View Orders"
              btnIcon={<COMMS_SVGS.AirplaneOutline />}
              onClick={() => {
                dispatch(updateActiveZoAIMessageData(data));

                if (data?.status === 'AddingItems') {
                  dispatch(updateZoeyScreen('pendingDraftOrders'));
                } else {
                  dispatch(updateZoeyScreen('pendingSubmittedOrders'));
                }
                dispatch(updateZoeyOrderStatus(data?.status));
              }}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="zoey-reminder-card comms-message-bubble-text">
      <span style={{ ...theme.fontConfig.semiBold, ...{ color: '#7f4eff' } }}>
        Reminder
      </span>
      <span style={theme.fontConfig.bold}>{lines?.[0]}</span>
      {lines?.slice(1).map((data) => {
        const index = data.indexOf(':');
        const key = data.slice(0, index + 1);
        const value = data.slice(index + 1);
        return (
          <span style={theme.fontConfig.regular}>
            <span style={theme.fontConfig.bold}>{key}</span>
            {value}
          </span>
        );
      })}
      <br />
      {getActionButtons()}
    </div>
  );
};

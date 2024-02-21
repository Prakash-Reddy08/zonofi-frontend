import React from 'react';
import { ChatActionType } from '@zonofi/shared';
import { ChatActionPricesDrawer } from './chat-action-prices-drawer';
import { ChatActionSchemesDrawer } from './chat-action-schemes-drawer';

interface ActionDrawer {
  open: boolean;
  type: ChatActionType;
  subHeading: string | any;
}

interface ChatActionDrawerProps {
  actionDrawer: ActionDrawer;
  onCloseDrawer: any;
}

export const ChatActionDrawer: React.FC<ChatActionDrawerProps> = ({
  actionDrawer,
  onCloseDrawer,
}) => {
  if (actionDrawer?.type === ChatActionType.SEND_PRICES) {
    return (
      <ChatActionPricesDrawer
        actionDrawer={actionDrawer}
        onCloseDrawer={onCloseDrawer}
      />
    );
  }
  if (actionDrawer?.type === ChatActionType.SEND_SCHEMES) {
    return (
      <ChatActionSchemesDrawer
        actionDrawer={actionDrawer}
        onCloseDrawer={onCloseDrawer}
      />
    );
  }
  return <></>;
};

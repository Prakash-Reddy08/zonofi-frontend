import { ChatActionType } from '@zonofi/shared';
import React from 'react';

interface ActionDrawer {
  open: boolean;
  type: ChatActionType;
  subHeading: string | any;
}

interface ChatActionDrawerProps {
  actionDrawer: ActionDrawer;
  onCloseDrawer: any;
}

export const ChatActionSchemesDrawer: React.FC<ChatActionDrawerProps> = ({
  actionDrawer,
  onCloseDrawer,
}) => {
  return <div></div>;
};

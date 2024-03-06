import { Drawer } from '@mui/material';
import {
  dispatch,
  getChatActionDrawer,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatActionType } from '@zonofi/shared';
import React from 'react';
import { OrderSummary } from './order-summary/order-summary';

interface ChatActionViewOrderDrawerProps {}

export const ChatActionViewOrderDrawer: React.FC<
  ChatActionViewOrderDrawerProps
> = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.VIEW_ORDER,
        suggestions: [],
        orderId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
  };

  return (
    <Drawer
      open={actionDrawer?.open}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <OrderSummary />
    </Drawer>
  );
};

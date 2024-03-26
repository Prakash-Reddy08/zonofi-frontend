import {
  dispatch,
  getChatActionDrawer,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatActionType } from '@zonofi/shared';
import React from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';

export const ChatActionSendPaymentLink: React.FC = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const { open, entityId, customerId } = actionDrawer;

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PAYMENT_REQUEST,
        suggestions: [],
        entityId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
  };

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <div></div>
    </DrawerWrapper>
  );
};

import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';

export const ChatActionSendPaymentLink: React.FC = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const { open, entityId, customerId } = actionDrawer;

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <div></div>
    </DrawerWrapper>
  );
};

import { DrawerWrapper } from '@zonofi/commerce-common';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { DrawerHeader } from '../drawer-header';
import { OrderReceiptDrawer } from './components/OrderReceiptDrawer';
import { COMMS_SVGS } from '../../../assets';
import { ThemeContext } from '@zonofi/shared';

export const ChatActionSendOrderReceiptDrawer: React.FC = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { theme } = React.useContext(ThemeContext);
  const { open, suggestions } = actionDrawer;
  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  // const { sendOrderRecipt } = useOrderReceiptDrawerHook();

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <div
        className="chat-drawer-main"
        style={{ overflow: 'hidden', backgroundColor: '#ecf0f4' }}
      >
        <DrawerHeader
          onCloseActionDrawer={onCloseActionDrawer}
          action={actionDrawer?.type || ''}
        />
        <OrderReceiptDrawer />

        {/* {renderOrderReceiptFooter()} */}
      </div>
    </DrawerWrapper>
  );
};

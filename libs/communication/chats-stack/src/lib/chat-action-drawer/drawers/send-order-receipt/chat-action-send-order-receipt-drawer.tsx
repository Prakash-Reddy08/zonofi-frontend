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
import { DrawerWrapper } from '../../drawer-wrapper';
import { MessageType } from '@zonofi/common';
interface ChatDrawerForOrderReceiptProps {
  publishMessage: (type: MessageType, data: any, text?: string) => void;
}

export const ChatActionSendOrderReceiptDrawer: React.FC<
  ChatDrawerForOrderReceiptProps
> = ({ publishMessage }) => {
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
        <div className="divider" />
        <OrderReceiptDrawer publishMessage={publishMessage} />

        {/* {renderOrderReceiptFooter()} */}
      </div>
    </DrawerWrapper>
  );
};

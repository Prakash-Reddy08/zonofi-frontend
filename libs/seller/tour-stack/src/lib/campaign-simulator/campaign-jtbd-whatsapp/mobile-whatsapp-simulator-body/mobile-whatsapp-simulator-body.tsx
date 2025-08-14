import React from 'react';
import { WhatsappChatSimulator } from '../whatspp-chat-simulator/whatsapp-chat-simulator';
import { useMobileWhatsappSimulatorBody } from './hooks/use-mobile-whatsapp-simulator-body';
import {
  CustomSwipeableDrawer,
  WhatsappChatMenu,
} from '../mobile-whatsapp-simulator/components';
import { CustomerSearchResponse } from '@zonofi/seller-rtk-store';

interface MobileWhatsappSimulatorBodyProps {
  changeToZonoMoneySimulator: (url: string) => void;
  customer: CustomerSearchResponse | null;
  setContentIndex: (val: number) => void;
  setCustomer: (val: CustomerSearchResponse) => void;
}

export const MobileWhatsappSimulatorBody: React.FC<
  MobileWhatsappSimulatorBodyProps
> = ({
  changeToZonoMoneySimulator,
  customer,
  setContentIndex,
  setCustomer,
}) => {
  const {
    chatContainerRef,
    groupedMessages,
    menuItems,
    onMenuClick,
    onMenuItemClick,
    onCloseMenu,
    onSendMenuClick,
    openMenu,
    publishQuickReply,
    quickReply,
  } = useMobileWhatsappSimulatorBody({
    customer,
    setContentIndex,
    setCustomer,
  });
  return (
    <>
      <WhatsappChatSimulator
        changeToZonoMoneySimulator={changeToZonoMoneySimulator}
        chatContainerRef={chatContainerRef}
        groupedMessages={groupedMessages}
        publishQuickReply={publishQuickReply}
        onMenuClick={onMenuClick}
      />
      {openMenu && (
        <CustomSwipeableDrawer
          open={openMenu}
          onClose={onCloseMenu}
          maxHeight="80%"
        >
          <WhatsappChatMenu
            items={menuItems}
            onMenuItemClick={onMenuItemClick}
            onSendClick={onSendMenuClick}
            quickReply={quickReply}
          />
        </CustomSwipeableDrawer>
      )}
    </>
  );
};

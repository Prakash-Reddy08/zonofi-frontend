import React from 'react';
import { ZoeyFooter } from '../zoey-footer/zoey-footer';
import { ZoeyConversation } from '../zoey-conversation/zoey-conversation';
import { ZoeyHeader } from '../zoey-header/zoey-header';
import './zoey-chat.scss';
import { getZoeyActiveScreen, useAppSelector } from '@zonofi/seller-rtk-store';
import { ChatActionCreateInvoiceDrawer } from '@zonofi/communication-chats-stack';

export const ZoeyChat: React.FC = () => {
  const zoeyActiveScreen = useAppSelector(getZoeyActiveScreen);

  return (
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      <div className="zoey-chat">
        <ZoeyHeader />
        <ZoeyConversation />
        {/* {zoeyActiveScreen === 'chat' || zoeyActiveScreen === 'welcome' ? (
        <ZoeyFooter />
      ) : null} */}
      </div>
      {/* <div style={{ width: 400 }}>
        <ChatActionCreateInvoiceDrawer isWindowComponent={true} />
      </div> */}
    </div>
  );
};

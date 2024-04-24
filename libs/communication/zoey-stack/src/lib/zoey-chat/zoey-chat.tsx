import React from 'react';
import { ZoeyFooter } from '../zoey-footer/zoey-footer';
import { ZoeyConversation } from '../zoey-conversation/zoey-conversation';
import { ZoeyHeader } from '../zoey-header/zoey-header';
import './zoey-chat.scss';
import { getZoeyActiveScreen, useAppSelector } from '@zonofi/seller-rtk-store';

export const ZoeyChat: React.FC = () => {
  const zoeyActiveScreen = useAppSelector(getZoeyActiveScreen);

  return (
    <div className="zoey-chat">
      <ZoeyHeader />
      <ZoeyConversation />
      {/* {zoeyActiveScreen === 'chat' || zoeyActiveScreen === 'welcome' ? (
        <ZoeyFooter />
      ) : null} */}
    </div>
  );
};

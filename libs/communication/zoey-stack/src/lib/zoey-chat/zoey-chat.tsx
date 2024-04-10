import React from 'react';
import { ZoeyFooter } from '../zoey-footer/zoey-footer';
import { ZoeyConversation } from '../zoey-conversation/zoey-conversation';
import { ZoeyHeader } from '../zoey-header/zoey-header';
import './zoey-chat.scss';

export const ZoeyChat: React.FC<any> = () => {
  return (
    <div className="zoey-chat">
      <div>
        {/* <ZoeyActionButton
        btnText="View Invoices"
        btnIcon={<COMMS_SVGS.Eye className={'zoey-input-reminder-eye'} />}
      /> */}
      </div>
      <ZoeyHeader />
      <ZoeyConversation />
      <ZoeyFooter />
    </div>
  );
};

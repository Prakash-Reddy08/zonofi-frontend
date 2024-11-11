import React, { useContext } from 'react';
import './zoey-empty-chat.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { Strings, ThemeContext } from '@zonofi/shared';
import { ZoeyActionButton } from '../zoey-action-button/zoey-action-button';

export const ZoeyEmptyChat: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;

  return (
    <div className="zoey-empty-chat">
      <COMMS_SVGS.ZoeyIcon className="zoey-empty-chat-icon" />
      <span
        style={{ ...theme.fontConfig.semiBold }}
        className="zoey-empty-chat-heading"
      >
        {Strings.ZOEY_WELCOME_HEADING}
      </span>
      <span
        style={{ ...theme.fontConfig.regular }}
        className="zoey-empty-chat-sub-heading comms-font-size-sub-heading"
      >
        {Strings.ZOEY_WELCOME_MESSAGE}
      </span>
      <div className="zoey-empty-chat-action-btns">
        <ZoeyActionButton onClick={() => {}} btnText="Buy Supplies" />
        <ZoeyActionButton
          onClick={() => {}}
          btnText="Track Payments"
          btnIcon={<COMMS_SVGS.Eye />}
        />
        <ZoeyActionButton
          onClick={() => {}}
          btnText="Track Orders"
          btnIcon={<COMMS_SVGS.Eye />}
        />
        <ZoeyActionButton
          onClick={() => {}}
          btnText="Find Schemes"
          btnIcon={<COMMS_SVGS.Eye />}
        />
        <ZoeyActionButton onClick={() => {}} btnText="Message" />
      </div>
    </div>
  );
};

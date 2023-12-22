import React from 'react';
import './chat-header.scss';
import { Avatar } from '../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface ChatHeaderProps {
  channel: string;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ channel }) => {
  return (
    <div className="pn-header">
      <div className="pn-header__left">
        <Avatar size="medium" id={channel} />
        <div>
          <div className="pn-header__left__text">{channel}</div>
          <div className="pn-header__left__about">
            Customers - 32, CFAs - 5 & Sun Pharma - 3
          </div>
        </div>
      </div>
      <div className="pn-header__right">
        <span className="pn-header__right__button">
          <COMMS_SVGS.MemberIcon />
        </span>
        <span className="pn-header__right__button">
          <COMMS_SVGS.InfoIcon />
        </span>
      </div>
    </div>
  );
};

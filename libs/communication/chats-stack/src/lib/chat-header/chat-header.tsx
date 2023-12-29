import React from 'react';
import './chat-header.scss';
import { Avatar } from '../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

interface ChatHeaderProps {}

export const ChatHeader: React.FC<ChatHeaderProps> = () => {
  const channel = useAppSelector(getCurrentChannel);
  return (
    <div className="pn-header">
      <div className="pn-header__left">
        <Avatar size="medium" id={channel?.channelName} />
        <div>
          <div className="pn-header__left__text">{channel?.channelName}</div>
          <div className="pn-header__left__about">
            {`${channel?.channelMembers?.length || 0} members`}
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

import React from 'react';
import './chat-header.scss';
import { Avatar } from '../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

interface ChatHeaderProps {
  openDetailsDrawer: () => void;
  setDetailsDrawerSelectedTab: (val: 'about' | 'members') => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = (props) => {
  const channel = useAppSelector(getCurrentChannel);
  return (
    <div className="pn-header">
      <div className="pn-header__left">
        <Avatar size="medium" id={channel?.channelName} />
        <div>
          <div className="pn-header__left__text">{channel?.channelName}</div>
          {/* <div className="pn-header__left__about">Channel Members</div> */}
        </div>
      </div>
      <div className="pn-header__right">
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => {
            props.setDetailsDrawerSelectedTab('members');
            props.openDetailsDrawer();
          }}
          className="pn-header__right__button"
        >
          <COMMS_SVGS.MemberIcon />
        </span>
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => {
            props.setDetailsDrawerSelectedTab('about');
            props.openDetailsDrawer();
          }}
          className="pn-header__right__button"
        >
          <COMMS_SVGS.InfoIcon />
        </span>
      </div>
    </div>
  );
};

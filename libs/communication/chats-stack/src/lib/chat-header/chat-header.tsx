import React from 'react';
import './chat-header.scss';
import { Avatar } from '../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  ChannelTypeEnum,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChannelDetailsTabs, titleTruncate } from '@zonofi/shared';
import { Tooltip } from '@mui/material';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface ChatHeaderProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = (props) => {
  const loggedInUserType = useGetLoggedInUserType();
  const channel = useAppSelector(getCurrentChannel);

  const channelProps: ChatHeaderComponentProps = {
    ...props,
    id: channel?.id,
    title: titleTruncate(channel?.channelName, 50),
    avatarIcon: channel?.emojiId,
    showSubText: channel?.type !== ChannelTypeEnum.APP,
    subText:
      loggedInUserType === 'distributor'
        ? `Company Users - ${channel?.teamMembers?.length || 0}`
        : `Customers - ${channel?.customers?.length || 0}, Company Users - ${
            channel?.teamMembers?.length || 0
          }`,
    showDetails: channel?.type !== ChannelTypeEnum.APP,
  };

  return <ChatHeaderComponent {...channelProps} />;
};

interface ChatHeaderComponentProps extends ChatHeaderProps {
  id: string;
  title: string;
  avatarIcon?: string;
  showSubText: boolean;
  subText?: string;
  showDetails: boolean;
}

const ChatHeaderComponent: React.FC<ChatHeaderComponentProps> = ({
  title,
  id,
  avatarIcon,
  showSubText,
  subText,
  openDetailsDrawer,
  showDetails,
}) => {
  return (
    <div className="pn-header">
      <div className="pn-header__left">
        <Avatar size="medium" title={title} id={id} emoji={avatarIcon} />
        <div>
          <div className="pn-header__left__text">{title}</div>
          {showSubText && (
            <div className="pn-header__left__about">{subText}</div>
          )}
        </div>
      </div>
      {showDetails && (
        <div className="pn-header__right">
          <span
            style={{ cursor: 'pointer' }}
            onClick={() => {
              openDetailsDrawer(ChannelDetailsTabs.MEMBERS);
            }}
            className="pn-header__right__button"
          >
            <Tooltip title="Members">
              <COMMS_SVGS.MemberIcon />
            </Tooltip>
          </span>
          <span
            style={{ cursor: 'pointer' }}
            onClick={() => {
              openDetailsDrawer(ChannelDetailsTabs.ABOUT);
            }}
            className="pn-header__right__button"
          >
            <Tooltip title="Info">
              <COMMS_SVGS.InfoIcon />
            </Tooltip>
          </span>
        </div>
      )}
    </div>
  );
};

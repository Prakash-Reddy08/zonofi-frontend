import React from 'react';
import '../styles/chat-styles.scss';
import './chat-header.scss';
import { Avatar } from '../avatar';
import { ChatHeaderProps } from './chat-header-common';
import { chatStyles } from '../styles';
import { theme, titleTruncate } from '@zonofi/common';
import { camelCase, startCase } from 'lodash';
import { Tooltip } from '@mui/material';
import { ChatSVGS } from '../assets';
import { useGetCurrentChannelData } from '../hooks';

export const ChatHeader: React.FC<ChatHeaderProps> = ({ onOpenDetails }) => {
  const { channelId, channelName, description, isActive, isApp, isMyIssue } =
    useGetCurrentChannelData();

  return (
    <div className="pn-header chat-flexRowAlCenterJcSpaceBetn">
      <div className="chat-flexRowAlCenter">
        <Avatar
          id={channelId}
          size={'small'}
          title={channelName}
          variant={'user'}
        />
        <div>
          <div
            className="comms-font-size-regular"
            style={{ ...chatStyles.fontSemiBold14, color: theme.text.primary }}
          >
            {titleTruncate(startCase(camelCase(channelName)), 50)}
          </div>
          <div
            className="comms-font-size-small"
            style={{ ...chatStyles.fontRegular10, color: theme.text.secondary }}
          >
            {titleTruncate(description, 150)}
          </div>
        </div>
      </div>
      {!isApp && (
        <div className="pn-header__right">
          {isMyIssue && (
            <span
              className="pn-header__right__action"
              // onClick={onPress}
            >
              {isActive ? 'End Thread' : 'Re-open Thread'}
            </span>
          )}
          <span onClick={onOpenDetails} className="pn-header__right__button">
            <Tooltip title="Info">
              <ChatSVGS.InfoIcon
                style={{ transform: 'translateY(2px)' }}
                color={theme.text.secondary}
              />
            </Tooltip>
          </span>
        </div>
      )}
    </div>
  );
};

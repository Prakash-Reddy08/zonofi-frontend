import React from 'react';
import './chat-header.scss';
import { Avatar } from '../avatar';
import { theme, titleTruncate } from '@zonofi/common';
import { camelCase, startCase } from 'lodash';
import { Tooltip } from '@mui/material';
import {
  ChatHeaderProps,
  ChatSVGS,
  chatStyles,
  useGetCurrentChannelData,
} from '../../common';

export const ChatHeader: React.FC<ChatHeaderProps> = ({ onOpenDetails }) => {
  const {
    channelId,
    channelName,
    channelMembersNames,
    isActive,
    isApp,
    isMyIssue,
  } = useGetCurrentChannelData();

  return (
    <div
      className="pn-header chat-flexRowAlCenterJcSpaceBetn"
      style={{ background: theme.chat.header }}
    >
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
            style={chatStyles.fontSemiBold14Primary}
          >
            {titleTruncate(startCase(camelCase(channelName)), 50)}
          </div>
          <div
            className="comms-font-size-small"
            style={chatStyles.fontRegular10Secondary}
          >
            {titleTruncate(channelMembersNames, 150)}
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

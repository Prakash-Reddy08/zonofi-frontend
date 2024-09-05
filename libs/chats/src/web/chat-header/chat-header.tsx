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

interface ChatHeaderWebProps extends ChatHeaderProps {
  rightSection: JSX.Element;
}

export const ChatHeader: React.FC<ChatHeaderWebProps> = ({
  onOpenDetails,
  rightSection,
}) => {
  const { channelId, channelName, channelMembersNames, isApp, locked } =
    useGetCurrentChannelData();

  return (
    <div
      className="pn-header chat-flexRowAlCenterJcSpaceBetn"
      style={{ background: theme.chat.header }}
    >
      <div className="chat-flexRowAlCenter" onClick={onOpenDetails}>
        <Avatar
          id={channelId}
          size={'small'}
          title={channelName}
          variant={locked ? 'locked' : 'user'}
        />
        <div>
          <div
            className="comms-font-size-regular"
            style={chatStyles.fontSemiBold14Primary}
          >
            {titleTruncate(startCase(camelCase(channelName)), 50)}
          </div>
          <div
            className="comms-font-size-small channel-members"
            style={chatStyles.fontRegular10Secondary}
          >
            {titleTruncate(channelMembersNames, 30)}
          </div>
        </div>
      </div>
      {!isApp && (
        <div className="pn-header__right">
          {rightSection}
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

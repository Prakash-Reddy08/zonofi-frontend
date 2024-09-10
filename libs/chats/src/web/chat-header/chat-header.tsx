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
import { updateCurrentChannel, dispatch } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';

interface ChatHeaderWebProps extends ChatHeaderProps {
  rightSection: JSX.Element;
  isBackShow?: boolean;
}

export const ChatHeader: React.FC<ChatHeaderWebProps> = ({
  onOpenDetails,
  rightSection,
  isBackShow = false,
}) => {
  const { channelId, channelName, channelMembersNames, isApp, locked } =
    useGetCurrentChannelData();

  const goBack = () => {
    dispatch(updateCurrentChannel(''));
  };

  return (
    <div
      className="pn-header chat-flexRowAlCenterJcSpaceBetn"
      style={{ background: theme.chat.header }}
    >
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        {isBackShow && (
          <div
            onClick={() => {
              goBack();
            }}
            style={{ cursor: 'pointer', minWidth: 50 }}
          >
            <img
              src={SHARED_SVGS.ArrowLeft}
              alt=""
              style={{ marginLeft: 6, marginTop: 6, marginRight: -30 }}
            />
          </div>
        )}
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
              className="comms-font-size-small"
              style={chatStyles.fontRegular10Secondary}
            >
              {titleTruncate(channelMembersNames, 30)}
            </div>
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

import React from 'react';
import './chat-header.scss';
import { Avatar } from '../avatar';
import { theme, titleTruncate } from '@zonofi/common';
import { Tooltip } from '@mui/material';
import {
  ChatHeaderProps,
  ChatSVGS,
  chatStyles,
  useGetCurrentChannelData,
} from '@zonofi/chats-common';
import {
  updateCurrentChannel,
  dispatch,
  ChannelTypeEnum,
  IssueTransactionType,
  GroupSubTypeEnum,
  GroupTypeEnum,
  updateShortCut,
} from '@zonofi/seller-rtk-store';
import { IssueAvatarMap } from '../helpers';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';

interface ChatHeaderWebProps extends ChatHeaderProps {
  rightSection: JSX.Element;
  isBackShow?: boolean;
  belowHeaderBanner?: JSX.Element;
}

export const ChatHeader: React.FC<ChatHeaderWebProps> = ({
  onOpenDetails,
  rightSection,
  isBackShow = false,
  belowHeaderBanner,
}) => {
  const {
    channelId,
    channelName = '',
    channelMembersNames,
    isApp,
    locked,
    transactionType = IssueTransactionType.UNKNOWN,
    optedOut,
    type,
    channelMembersCount,
    channelSubType,
    channelType,
    hideKeyboardIcon,
  } = useGetCurrentChannelData();

  const goBack = () => {
    dispatch(updateCurrentChannel(''));
  };

  const [isKeyBoardHover, setIsKeyBoardHover] = React.useState(false);
  const [isInfoHover, setIsInfoHover] = React.useState(false);

  return (
    <div className="chat-header-container">
      <div
        className="pn-header chat-flexRowAlCenterJcSpaceBetn"
        style={{ background: theme.chat.header }}
      >
        <div className="chat-flexRowAlCenter">
          {isBackShow && (
            <div onClick={goBack} style={{ cursor: 'pointer', minWidth: 50 }}>
              <img
                src={ChatSVGS.BackIcon}
                alt=""
                style={{ marginLeft: 6, marginTop: 6, marginRight: -30 }}
              />
            </div>
          )}
          <div className="chat-flexRowAlCenter" onClick={onOpenDetails}>
            {type !== ChannelTypeEnum.ISSUETHREAD ? (
              <div
                className="avatar-with-icon"
                style={{
                  ...(channelSubType === GroupSubTypeEnum.CUST
                    ? { marginRight: '10px' }
                    : {}),
                }}
              >
                <Avatar
                  id={channelId}
                  size={'small'}
                  title={channelName}
                  isChannel={true}
                  variant={
                    locked
                      ? 'locked'
                      : channelSubType === GroupSubTypeEnum.CUST ||
                          channelType === 'THG' ||
                          channelType === 'INT' ||
                          channelType === GroupTypeEnum.WAHA ||
                          channelType === GroupTypeEnum.WAGR
                        ? 'group'
                        : 'user'
                  }
                />
                {type !== ChannelTypeEnum.CUSTOMERTHREAD && type !== 'CUST' && (
                  <div className="avatar-icon-badge waha">
                    <img
                      src={
                        channelSubType === 'THG'
                          ? ChatSVGS.ZotokWhiteBorder
                          : channelType === 'WAGR' && channelSubType === 'BROD'
                            ? ChatSVGS.BroadcastWhiteBorder
                            : ChatSVGS.WhatsappWhiteBorder
                      }
                      alt="waha-icon"
                      className="waha-icon"
                    />
                  </div>
                )}
                {channelType === GroupTypeEnum.WAHA &&
                  channelSubType === GroupSubTypeEnum.CUST && (
                    <div className={`avatar-icon-badge waha`}>
                      <img
                        src={ChatSVGS.WhatsappWhiteBorder}
                        alt="status"
                        className="waha-icon"
                      />
                    </div>
                  )}
              </div>
            ) : (
              <img
                src={IssueAvatarMap?.[transactionType]}
                alt=""
                className="threads-tab-issue-thread-avatar"
              />
            )}
            <div>
              <div
                className="comms-font-size-regular channel-name"
                style={chatStyles.fontSemiBold14Primary}
              >
                {titleTruncate(channelName, 50)}
                {optedOut && <ChatSVGS.Unsubscribe color="#DD360C" />}
              </div>
              <div
                className="comms-font-size-small"
                style={chatStyles.fontRegular10Secondary}
              >
                {titleTruncate(channelMembersNames, 30, {
                  channelMembersCount: channelMembersCount,
                  displayRemainingCount: true,
                })}
              </div>
            </div>
          </div>
        </div>

        {!isApp && (
          <div className="pn-header__right">
            {rightSection}
            {!hideKeyboardIcon && (
              <Tooltip title="Keyboard Shortcuts" arrow>
                <span
                  className="pn-header__right__button hoverIcon"
                  onMouseEnter={() => setIsKeyBoardHover(true)}
                  onMouseLeave={() => setIsKeyBoardHover(false)}
                  onClick={() => dispatch(updateShortCut(true))}
                  style={{ marginLeft: '2px', marginRight: '2px' }}
                >
                  <CustomSvg
                    svg={SHARED_SVGS.KeyboardShortcutIcon}
                    colors={{
                      fill: isKeyBoardHover ? '#33A7E8' : '#454545',
                    }}
                    width={24}
                    height={24}
                  />
                </span>
              </Tooltip>
            )}
            <Tooltip title="Info" arrow>
              <span
                onClick={onOpenDetails}
                className="pn-header__right__button hoverIcon"
                onMouseEnter={() => setIsInfoHover(true)}
                onMouseLeave={() => setIsInfoHover(false)}
              >
                <CustomSvg
                  svg={SHARED_SVGS.InfoNewIcon}
                  colors={{
                    fill: isInfoHover ? '#33A7E8' : '#454545',
                  }}
                  width={25}
                  height={25}
                />
              </span>
            </Tooltip>
          </div>
        )}
      </div>
      {belowHeaderBanner}
    </div>
  );
};

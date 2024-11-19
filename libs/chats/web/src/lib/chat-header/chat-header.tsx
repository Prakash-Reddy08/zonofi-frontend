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
  useAppSelector,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
  IssueTransactionType,
} from '@zonofi/seller-rtk-store';

interface ChatHeaderWebProps extends ChatHeaderProps {
  rightSection: JSX.Element;
  isBackShow?: boolean;
}

export const ChatHeader: React.FC<ChatHeaderWebProps> = ({
  onOpenDetails,
  rightSection,
  isBackShow = false,
}) => {
  const {
    channelId,
    channelName,
    channelMembersNames,
    isApp,
    locked,
    transactionType,
    optedOut,
  } = useGetCurrentChannelData();
  const activeTheadTab = useAppSelector(getThreadTabNavigationValue);

  const goBack = () => {
    dispatch(updateCurrentChannel(''));
  };

  const getIssueThreadAvatar = (
    transactionType: IssueTransactionType | undefined
  ) => {
    switch (transactionType) {
      case IssueTransactionType.DISPATCH:
        return ChatSVGS.ChatAvatarDispatch;
      case IssueTransactionType.INVOICE:
        return ChatSVGS.ChatAvatarInvoice;
      case IssueTransactionType.ORDER:
        return ChatSVGS.ChatAvatarOrder;
      case IssueTransactionType.PAYMENT:
        return ChatSVGS.ChatAvatarPayment;
      default:
        return ChatSVGS.ChatAvatarGeneral;
    }
  };

  return (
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
          {activeTheadTab !== ChannelTypeEnum.ISSUETHREAD && (
            <Avatar
              id={channelId}
              size={'small'}
              title={channelName}
              variant={locked ? 'locked' : 'user'}
            />
          )}
          {activeTheadTab === ChannelTypeEnum.ISSUETHREAD && (
            <img
              src={getIssueThreadAvatar(transactionType)}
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

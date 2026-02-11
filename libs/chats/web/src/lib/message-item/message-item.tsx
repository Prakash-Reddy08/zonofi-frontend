import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MessageActions } from '../message-actions';
import {
  AvatarVariant,
  chatStyles,
  MessageItemProps,
  useGetMessageData,
  useGetTotalMessageCount,
  ChatSVGS,
  isSupportSubTag,
} from '@zonofi/chats-common';
import { MessageTemplate } from '../message-template';
import { Avatar } from '../avatar';
import './message-item.scss';
import {
  ChatActionType,
  colors,
  displayDateTime,
  MessageType,
  theme,
} from '@zonofi/common';
import { isUndefined } from 'lodash';
import { dispatch, updateChatActionDrawer } from '@zonofi/seller-rtk-store';
import { ChannelUpdateMessage } from '../channel-update-message/channel-update-message';
import { MessagesReactions } from '../messages-reactions/messages-reactions';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';

export const MessageItemView: React.FC<MessageItemProps> = ({
  envelope,
  isAppChannel,
  navigateToIssueThread,
  scrollToItem,
  channelId,
  footerRef,
  getWaGroupMessages,
  getWaGroupMessagesResponse,
  listRefGroupMessages,
  showGroupMessages,
  key = '',
  scrollToItemGroupMessage = () => {},
  focusedMessage = null,
  setFocusedMessage,
  selected = false,
  onSelectionChange,
}) => {
  const {
    chat: { reply: msgTheme },
  } = theme;
  const ref = useRef<HTMLDivElement>(null);
  const { messageCount, getMessageCount } = useGetTotalMessageCount();

  const {
    deleted,
    variant,
    isIssue,
    msgActions,
    userId,
    userName,
    avatarVariant,
    actionsLoading,
    connectedThread,
    msgId,
    msgType,
    text = '',
    msgTime,
    timetoken,
    waGroup,
    reactions,
    systemButtons = [],
    messageTag,
    subTagValue,
  } = useGetMessageData(envelope);

  const hasTagActions =
    variant === 'receiver' &&
    Boolean(messageTag?.tag) &&
    messageTag?.sub_tag !== 'null' &&
    Boolean(messageTag?.sub_tag) &&
    !isSupportSubTag(subTagValue || '');

  const [emojiPickerShown, setEmojiPickerShown] = useState<boolean>(false);
  const [loadMoreActionsClicked, setLoadMoreActionsClicked] =
    useState<boolean>(false);
  const [reactionSelected, setReactionSelected] = useState<
    number | undefined
  >();

  const pickerContainerRef = useRef<HTMLDivElement | null>(null);

  const handleReactionInfo = useCallback(
    (reaction, index: number | undefined) => {
      // const reactionSelectedForInfo = e.target.value
      console.log(reaction?.emoji, index);
      setReactionSelected((prevIndex) =>
        prevIndex === index ? undefined : index
      );
    },
    []
  );

  useEffect(() => {
    if (connectedThread) {
      const { threadId, timetoken } = connectedThread;
      getMessageCount(threadId, timetoken);
    }
  }, [connectedThread]);

  if (deleted) return null;

  if (msgType === MessageType.CHANNEL_UPDATE) {
    return <ChannelUpdateMessage text={text} updateTime={msgTime} />;
  }

  return (
    <div
      className={`message-item chat-${
        variant === 'sender' ? 'flexColumnAlEnd' : 'flexColumnAlStart'
      }`}
      style={envelope?.actions?.reaction ? { marginBottom: '26px' } : {}}
      data-key={msgId}
      key={timetoken}
      data-timestamp={!showGroupMessages ? waGroup?.timestamp || 0 : timetoken}
      onMouseLeave={(e) => {
        // e.stopPropagation();s
        setEmojiPickerShown(false);
        setLoadMoreActionsClicked(false);
      }}
    >
      <div className={`chat-flexRowAlEnd template-root ${variant}`}>
        {isIssue && (
          <div
            className="issue-marker"
            style={{ borderColor: theme.text.secondary }}
          />
        )}
        {!isIssue && variant === 'receiver' && (
          <Avatar
            id={userId}
            title={userName}
            variant={avatarVariant as AvatarVariant}
            size="mini"
            className="group-thread-message-avatar"
          />
        )}
        <div className={'chat-flexColumnAl-end'}>
          {!isAppChannel && !isIssue && (
            <MessageActions
              msgCardWidth={ref.current?.clientWidth || 0}
              actions={msgActions}
              variant={variant}
              actionsLoading={actionsLoading}
              emojiPickerShown={emojiPickerShown}
              setEmojiPickerShown={setEmojiPickerShown}
              footerRef={footerRef}
              envelope={envelope}
              loadMoreActionsClicked={loadMoreActionsClicked}
              setLoadMoreActionsClicked={setLoadMoreActionsClicked}
              pickerContainerRef={pickerContainerRef}
              pickerContainerWidth={
                pickerContainerRef?.current?.clientWidth || 253
              }
              showGroupMessages={showGroupMessages}
            />
          )}

          <div
            className={
              systemButtons.length > 0 ? `template-container ${variant}` : ''
            }
          >
            <div className="message-item-bubble-wrapper">
              {hasTagActions && (
                <div
                  className="message-item-checkbox-wrapper"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Checkbox
                    size="small"
                    checked={selected}
                    onChange={() => onSelectionChange?.(msgId, !selected)}
                    sx={{
                      padding: 0,
                      color: 'rgba(0, 0, 0, 0.54)',
                      '&.Mui-checked': {
                        color: '#32a7e8',
                      },
                    }}
                  />
                </div>
              )}
              <MessageTemplate
                ref={ref}
                envelope={envelope}
                scrollToItem={scrollToItem}
                key={key}
                showGroupMessages={showGroupMessages}
                scrollToItemGroupMessage={scrollToItemGroupMessage}
                focusedMessage={focusedMessage}
                setFocusedMessage={setFocusedMessage}
                timetoken={timetoken}
                listRefGroupMessages={listRefGroupMessages}
              />
            </div>
            <div className="system-button-container">
              {systemButtons.map(
                (
                  { text, onPress, isLoading = false, disabled = false },
                  index
                ) => {
                  return (
                    <Button
                      variant="text"
                      key={index}
                      style={{
                        color: disabled ? theme.text.secondary : colors.white,
                        cursor: disabled ? 'not-allowed' : 'pointer',
                      }}
                      onClick={onPress}
                      className={`system-button comms-font-size-regular primary-font-semibold ${
                        disabled ? 'disabled' : ''
                      }`}
                      disabled={disabled}
                    >
                      {isLoading ? 'Please Wait...' : text}
                    </Button>
                  );
                }
              )}
            </div>
            {!isUndefined(connectedThread) && (
              <div
                className={`view-thread view-thread-${variant}`}
                style={{
                  background: msgTheme.background[variant],
                }}
                onClick={() => {
                  dispatch(
                    updateChatActionDrawer({
                      open: true,
                      type: ChatActionType.VIEW_ISSUE_THREAD,
                      channelId: connectedThread?.threadId,
                    })
                  );
                }}
              >
                {messageCount > 0 && (
                  <span
                    className="replyCount comms-font-size-regular"
                    style={{ ...chatStyles.fontSemiBold14Primary }}
                  >
                    {`${messageCount} replies`}
                  </span>
                )}
                <span
                  className="lastReply"
                  style={{
                    ...chatStyles.fontRegular12Secondary,
                    color: '#555555',
                  }}
                >
                  {`Last reply ${displayDateTime(connectedThread?.latestMessageTimeToken || '0')}`}
                </span>
                <ChatSVGS.Redirect className="redirect" />
              </div>
            )}
          </div>
        </div>
        {reactions.length > 0 && (
          <div
            className="message-item-reactions-container"
            style={
              variant === 'receiver'
                ? { left: '33px', paddingLeft: '12px' }
                : { right: 0, paddingRight: '12px' }
            }
          >
            <MessagesReactions
              reactions={reactions}
              onReactionSelectCallback={handleReactionInfo}
              reactionSelected={reactionSelected}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export const MessageItem = React.memo<MessageItemProps>(MessageItemView);

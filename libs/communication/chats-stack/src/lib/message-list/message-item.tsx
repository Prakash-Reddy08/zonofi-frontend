import React from 'react';
import { isEqual } from 'lodash';
import type { MessageListProps } from './message-list';
import {
  MessageEnvelope,
  useMessageListCore,
  COMMS_SVGS,
  MessagePayload,
  MessageFile,
} from '@zonofi/communication-components';
import { displayDateTime } from '../helpers';
import Icon from 'react-native-easy-icon';
import { Avatar } from '../avatar';
import { dispatch, updateEditMessage } from '@zonofi/seller-rtk-store';
import { MessageType } from '@zonofi/shared';

export type ItemProps = Pick<
  ReturnType<typeof useMessageListCore>,
  | 'addReaction'
  | 'emojiPickerShown'
  | 'getTime'
  | 'getUser'
  | 'isOwnMessage'
  | 'pubnub'
  | 'reactingToMessage'
  | 'removeReaction'
  | 'scrolledBottom'
  | 'setEmojiPickerShown'
  | 'users'
> & {
  envelope: MessageEnvelope;
  handleOpenReactions: (e: React.MouseEvent, tt) => void;
  listProps: Pick<
    MessageListProps,
    | 'bubbleRenderer'
    | 'enableReactions'
    | 'extraActionsRenderer'
    | 'fileRenderer'
    | 'filter'
    | 'messageRenderer'
    | 'reactionsPicker'
  >;
  scrollToBottom: () => void;
  localFiles: { [message: string]: MessageFile[] };
};

export const MessageListItem = React.memo(Item, (prev, next) => {
  if (prev.envelope.timetoken !== next.envelope.timetoken) return false;
  if (!isEqual(prev.envelope.actions, next.envelope.actions)) return false;
  if (!isEqual(prev.users, next.users)) return false;
  return true;
});

function Item({
  addReaction,
  emojiPickerShown,
  envelope,
  getTime,
  getUser,
  handleOpenReactions,
  isOwnMessage,
  listProps,
  pubnub,
  reactingToMessage,
  removeReaction,
  scrollToBottom,
  scrolledBottom,
  setEmojiPickerShown,
  users,
  localFiles,
}: ItemProps) {
  const {
    bubbleRenderer,
    enableReactions,
    extraActionsRenderer,
    fileRenderer,
    filter,
    messageRenderer,
    reactionsPicker,
  } = listProps;

  const handleCopy = async (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const actions = envelope.actions;
  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;
  if (deleted) return null;
  const uuid = envelope.uuid || envelope.publisher || '';
  const currentUserClass = isOwnMessage(uuid) ? 'pn-msg--own' : '';
  const message = envelope.message as MessagePayload;
  const dateTime = displayDateTime(envelope.timetoken as string);
  const isOwn = isOwnMessage(uuid);
  const user = message?.sender || getUser(uuid);
  const userName = envelope.message?.['userName'] || user?.name || uuid;
  // const file = isFilePayload(envelope.message) && envelope.message.file;
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const reactions = envelope.actions?.['reaction'];

  const receivers = actions?.['status']?.['delivered']?.map((val) => val.uuid);
  const seen = actions?.['status']?.['seen']?.map((val) => val.uuid);

  if (!(isOwn || seen?.includes(pubnub.getUUID()))) {
    pubnub.addMessageAction(
      {
        channel: envelope.channel,
        messageTimetoken: envelope.timetoken as string,
        action: { type: 'status', value: 'seen' },
      },
      function (status, response) {
        console.log(status, response);
      }
    );
  }

  const renderImageMessages = () => {
    let files: MessageFile[] = [];
    if (localFiles?.[message?.id]) {
      files = localFiles?.[message?.id];
    } else if (message?.files) {
      files = message?.files;
    }

    return (
      <div style={{ flexWrap: 'wrap' }}>
        {files.length === 1 ? (
          <img
            alt={files[0].name}
            className="pn-msg__image"
            src={files[0].url}
            height={200}
            width={400}
          />
        ) : (
          files?.map((file) => {
            const { url, name } = file;
            return (
              <img
                alt={name}
                className="pn-msg__image"
                src={url}
                height={120}
                width={160}
              />
            );
          })
        )}
      </div>
    );
  };

  const renderFileMessage = () => {
    if (message?.files) {
      const { files } = message;
      return (
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          {files?.map((file) => (
            <span className="pn-msg__document">
              {file?.type === 'application/pdf' && (
                <COMMS_SVGS.PdfIcon className="pn-msg__document__icon" />
              )}
              <div>
                <div className="pn-msg__document__name">{file?.name}</div>
                <div className="pn-msg__document__type">
                  {file?.name
                    ?.slice(file?.name?.lastIndexOf('.') + 1)
                    ?.toUpperCase()}
                </div>
              </div>
            </span>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`pn-msg ${currentUserClass}`} key={envelope.timetoken}>
      <Avatar
        size="small"
        id={uuid}
        title={userName}
        imgUrl={user?.profileUrl}
      />

      <div className="pn-msg__main">
        <div className="pn-msg__content">
          <div className="pn-msg__title">
            <span className="pn-msg__author">{userName}</span>
            <Icon name="dot-single" type="entypo" size={12} color="#808285" />
            <span className="pn-msg__time">{dateTime}</span>
            <Icon name="dot-single" type="entypo" size={12} color="#808285" />
            <span className="pn-msg__status">
              <COMMS_SVGS.Eye />
              {`${seen?.length || 0}/${receivers?.length || 0}`}
            </span>
          </div>
          {message?.text && (
            <div className="pn-msg__bubble">{editedText || message?.text}</div>
          )}
          <div>
            {message?.files?.length &&
              (message?.type === MessageType.IMAGE
                ? renderImageMessages()
                : message?.type === MessageType.FILE
                ? renderFileMessage()
                : '')}
          </div>
        </div>

        <div className="pn-msg__extras">
          {/* {file && file.name ? (
            fileRenderer ? (
              fileRenderer(file)
            ) : (
              <div className="pn-msg__file">
                {/\.(svg|gif|jpe?g|tiff?|png|webp|bmp)$/i.test(file.name) ? (
                  <img
                    alt={file.name}
                    className="pn-msg__image"
                    src={file.url}
                    onLoad={() => {
                      if (scrolledBottom) scrollToBottom();
                    }}
                  />
                ) : (
                  <div className="pn-msg__bubble">
                    <a
                      className="pn-msg__nonImage"
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                    >
                      {file.name}
                      <COMMS_SVGS.DownloadIcon />
                    </a>
                  </div>
                )}
              </div>
            )
          ) : null} */}

          {enableReactions && reactions ? (
            <div className="pn-msg__reactions">
              {Object.entries(reactions)
                .sort(([, a], [, b]) => b.length - a.length)
                .map(([reaction, instances]) => {
                  const instancesLimit = 99;
                  const instancesLimited = instances.slice(0, instancesLimit);
                  const instancesOverLimit =
                    instances.length - instancesLimited.length;
                  const userReaction = instances?.find(
                    (i) => i.uuid === pubnub.getUUID()
                  );
                  const userNames = instancesLimited.map((i) => {
                    const user = users.find((u) => u.id === i.uuid);
                    return user ? user.name : i.uuid;
                  });
                  const tooltipContent = `
                  ${userNames.join(', ')}
                  ${instancesOverLimit ? `and ${instancesOverLimit} more` : ``}
                `;

                  return (
                    <div
                      className={`pn-tooltip pn-msg__reaction ${
                        userReaction ? 'pn-msg__reaction--active' : ''
                      }`}
                      key={reaction}
                      data-tooltip={tooltipContent}
                      onClick={() => {
                        userReaction
                          ? removeReaction(
                              reaction,
                              envelope.timetoken,
                              userReaction.actionTimetoken
                            )
                          : addReaction(reaction, envelope.timetoken);
                      }}
                    >
                      {reaction} {instancesLimited.length}
                      {instancesOverLimit ? '+' : ''}
                    </div>
                  );
                })}
            </div>
          ) : null}
        </div>
      </div>

      <div className="pn-msg__actions">
        {isOwn && (
          <div
            onClick={() =>
              dispatch(
                updateEditMessage({
                  isEdit: true,
                  message: {
                    text: editedText || message?.text,
                    channel: envelope?.channel,
                    timetoken: envelope?.timetoken,
                  },
                })
              )
            }
          >
            <COMMS_SVGS.EditIcon />
          </div>
        )}
        <div onClick={() => handleCopy(message.text || '')}>
          <COMMS_SVGS.CopyIcon />
        </div>
        {/* <COMMS_SVGS.ShareIcon />
        <COMMS_SVGS.ReplyArrow /> */}
        <COMMS_SVGS.DeleteIcon
          onClick={() =>
            pubnub.addMessageAction({
              channel: envelope.channel,
              messageTimetoken: envelope.timetoken as string,
              action: { type: 'deleted', value: '.' },
            })
          }
        />
        {reactionsPicker && message?.type !== 'welcome' ? (
          <div
            className="pn-msg__reactions-toggle"
            title="Add a reaction"
            onClick={(e) => {
              emojiPickerShown && reactingToMessage === envelope.timetoken
                ? setEmojiPickerShown(false)
                : handleOpenReactions(e, envelope.timetoken);
            }}
          >
            <COMMS_SVGS.EmojiIcon />
          </div>
        ) : null}
      </div>
    </div>
  );
}

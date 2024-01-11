import React, { useState } from 'react';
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
import { MessageType } from '@zonofi/shared';
import { MessageActions } from '../message-actions';
import { DisplayMessage } from '../display-message';
import { dispatch, getAllChannels, upsertChannel, useAppSelector } from '@zonofi/seller-rtk-store';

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

  const [isEdit, setIsEdit] = useState(false);
  const currentChannel = useAppSelector(getAllChannels)?.[envelope?.channel];

  const actions = envelope.actions;
  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;
  if (deleted) return null;
  const uuid = envelope.uuid || envelope.publisher || '';
  const currentUserClass = isOwnMessage(uuid) ? 'pn-msg--own' : '';
  const message = envelope.message as MessagePayload;
  const dateTime = displayDateTime(envelope.timetoken as string);
  const isOwn = isOwnMessage(uuid);
  const user = message?.user;
  const userName = envelope.message?.['userName'] || user?.fName;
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

  pubnub.objects.setMemberships({
    uuid: pubnub.getUUID(),
    channels: [
      {
        id: currentChannel?.id,
        custom: {
          last_message_time_token: Date.now() + "0000",
        },
      },
    ],
  });
  if (currentChannel.unReadMessagesCount) {
    dispatch(upsertChannel({
      id: currentChannel.id,
      unreadMessagesCount: 0
    }))
  }


  return (
    <div className={`pn-msg ${currentUserClass}`} key={envelope.timetoken}>
      <Avatar
        size="small"
        id={uuid}
        title={userName}
        imgUrl={user?.avatar?.contentUrl}
      />

      <div className="pn-msg__main">
        <div className="pn-msg__content">
          <div className="pn-msg__title">
            <span className="pn-msg__author">{userName}</span>
            <Icon name="dot-single" type="entypo" size={12} color="#808285" />
            <span className="pn-msg__time">{dateTime}</span>
            {currentChannel?.type === 'customer' && (
              <>
                <Icon
                  name="dot-single"
                  type="entypo"
                  size={12}
                  color="#808285"
                />
                <span className="pn-msg__status">
                  <COMMS_SVGS.Eye style={{ marginRight: 4 }} />
                  {`${seen?.length || 0}/${receivers?.length || 0}`}
                </span>
              </>
            )}
            {editedText && (
              <>
                <Icon
                  name="dot-single"
                  type="entypo"
                  size={12}
                  color="#808285"
                />
                <span className="pn-msg__edited">Edited</span>
              </>
            )}
          </div>
          <DisplayMessage
            messageType={message?.type as MessageType}
            channel={currentChannel}
            isEdit={isEdit}
            envelope={envelope}
            localFiles={localFiles}
            pubnub={pubnub}
            onCloseEdit={() => setIsEdit(false)}
          />
        </div>

        <div className="pn-msg__extras">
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

      <MessageActions
        message={message}
        isOwn={isOwn}
        onDeleteMessage={() =>
          pubnub.addMessageAction({
            channel: envelope.channel,
            messageTimetoken: envelope.timetoken as string,
            action: { type: 'deleted', value: '.' },
          })
        }
        onEditMessage={() => setIsEdit(true)}
      />
    </div>
  );
}

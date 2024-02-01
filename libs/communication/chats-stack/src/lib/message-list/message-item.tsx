import React, { useState } from 'react';
import { isEqual } from 'lodash';
import type { MessageListProps } from './message-list';
import {
  setMessageSeen,
  useMessageListCore,
} from '@zonofi/communication-components';
import { MessageType } from '@zonofi/shared';
import { MessageActions } from '../message-actions';
import {
  MessageEnvelope,
  MessagePayload,
  getCurrentChannelId,
  store,
} from '@zonofi/seller-rtk-store';
import { AddThreadMembers } from '@zonofi/comms-channels-stack';
import { MessageContent } from '../message-content/';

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
  handleOpenReactions?: (e: React.MouseEvent, tt) => void;
  listProps?: Pick<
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
  const [addThreadMembersDrawerOpen, setAddThreadMembersDrawerOpen] =
    useState(false);

  const actions = envelope.actions;
  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;
  if (deleted) return null;
  const uuid = envelope.uuid || envelope.publisher || '';
  const currentUserClass = isOwnMessage(uuid) ? 'pn-msg--own' : '';
  const message = envelope.message as MessagePayload;
  const isOwn = isOwnMessage(uuid);
  const isIssueThread = message?.type === MessageType.ISSUE;
  const currentChannel = getCurrentChannelId(store.getState());

  setMessageSeen(pubnub, envelope, currentChannel);

  return (
    <div className={`pn-msg ${currentUserClass}`} key={envelope.timetoken}>
      <div className="pn-msg__current">
        {isIssueThread && <div className="pn-msg__issue-thread" />}
        <MessageContent
          envelope={envelope}
          isEdit={isEdit}
          onCloseEdit={() => setIsEdit(false)}
        />
        <MessageActions
          envelope={envelope}
          isOwn={isOwn}
          onEditMessage={() => setIsEdit(true)}
          setAddThreadMembersDrawerOpen={setAddThreadMembersDrawerOpen}
        />
      </div>
      <AddThreadMembers
        messageEnvelope={envelope}
        open={addThreadMembersDrawerOpen}
        onClose={() => {
          setAddThreadMembersDrawerOpen(false);
        }}
        tabSelection="customers"
        displayMessage={
          <div className="pn-msg__current">
            <MessageContent
              envelope={envelope}
              isEdit={false}
              onCloseEdit={() => {}}
            />
          </div>
        }
      />
    </div>
  );
}

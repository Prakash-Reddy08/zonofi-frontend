import React, { useState } from 'react';
import { isEqual } from 'lodash';
import {
  findThreadIdByUUID,
  setMessageSeen,
  useMessageListCore,
} from '@zonofi/communication-components';
import { MessageType } from '@zonofi/shared';
import { MessageActions } from '../message-actions';
import {
  MessageEnvelope,
  getCurrentChannelId,
  store,
} from '@zonofi/seller-rtk-store';
import { AddThreadMembers } from '@zonofi/comms-channels-stack';
import { MessageContent } from '../message-content';
import { MessageThread } from '../message-thread';

export type ItemProps = Pick<
  ReturnType<typeof useMessageListCore>,
  'isOwnMessage' | 'pubnub' | 'users'
> & {
  envelope: MessageEnvelope;
  scrollToBottom: () => void;
};

export const MessageListItem = React.memo(Item, (prev, next) => {
  if (prev.envelope.timetoken !== next.envelope.timetoken) return false;
  if (!isEqual(prev.envelope.actions, next.envelope.actions)) return false;
  if (!isEqual(prev.users, next.users)) return false;

  return true;
});

function Item({ envelope, isOwnMessage, pubnub, scrollToBottom }: ItemProps) {
  const [isEdit, setIsEdit] = useState(false);
  const [addThreadMembersDrawerOpen, setAddThreadMembersDrawerOpen] =
    useState(false);

  const actions = envelope.actions;
  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;
  if (deleted) return null;
  const uuid = envelope.uuid || envelope.publisher || '';
  const currentUserClass = isOwnMessage(uuid) ? 'pn-msg--own' : '';
  const message = envelope.message;
  const isOwn = isOwnMessage(uuid);
  const isIssueThread = message?.type === MessageType.ISSUE;
  const currentChannel = getCurrentChannelId(store.getState());

  setMessageSeen(pubnub, envelope, currentChannel);

  const ownThread = findThreadIdByUUID(actions, pubnub.getUUID());

  return (
    <div className={`pn-msg ${currentUserClass}`} key={envelope.timetoken}>
      <div className="pn-msg__current">
        {isIssueThread && <div className="pn-msg__issue-thread" />}
        <MessageContent
          envelope={envelope}
          isEdit={isEdit}
          onCloseEdit={() => setIsEdit(false)}
          scrollToBottom={scrollToBottom}
        />
        <MessageActions
          envelope={envelope}
          isOwn={isOwn}
          onEditMessage={() => setIsEdit(true)}
          setAddThreadMembersDrawerOpen={setAddThreadMembersDrawerOpen}
        />
      </div>
      {ownThread && (
        <MessageThread
          threadId={ownThread?.threadId}
          timeToken={ownThread?.timeToken}
        />
      )}{' '}
      <AddThreadMembers
        messageEnvelope={envelope}
        open={addThreadMembersDrawerOpen}
        onClose={() => {
          setAddThreadMembersDrawerOpen(false);
        }}
        tabSelection="customers"
        displayMessage={
          <div className="pn-msg__current">
            <MessageContent envelope={envelope} isEdit={false} />
          </div>
        }
      />
    </div>
  );
}

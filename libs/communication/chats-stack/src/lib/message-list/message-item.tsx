import React, { useState } from 'react';
import { isEqual } from 'lodash';
import type { MessageListProps } from './message-list';
import {
  COMMS_SVGS,
  setMessageSeen,
  useMessageListCore,
} from '@zonofi/communication-components';
import { Avatar } from '../avatar';
import { MessageType } from '@zonofi/shared';
import { MessageActions } from '../message-actions';
import { DisplayMessage } from '../display-message';
import {
  MessageEnvelope,
  MessagePayload,
  getCurrentChannelId,
  store,
} from '@zonofi/seller-rtk-store';
import { MessageInfo } from '../message-info';
import { AddThreadMembers } from '@zonofi/comms-channels-stack';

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
  const user = message?.user;
  const userName = user?.fName;
  // const file = isFilePayload(envelope.message) && envelope.message.file;
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const reactions = envelope.actions?.['reaction'];
  const isForwarded = message?.type === MessageType.FORWARD;
  const isIssueThread = message?.type === MessageType.ISSUE;
  const forwardMessage = message?.data as MessageEnvelope;
  const forwardMessageUser = forwardMessage?.message?.user;
  const currentChannel = getCurrentChannelId(store.getState());
  const receivers = actions?.['status']?.['delivered']?.map((val) => val.uuid);
  const seen = actions?.['status']?.['seen']?.map((val) => val.uuid);

  setMessageSeen(pubnub, envelope, currentChannel);

  return (
    <div className={`pn-msg ${currentUserClass}`} key={envelope.timetoken}>
      {isForwarded && (
        <div className="pn-msg__forward">
          <COMMS_SVGS.ForwardArrow />
          Forwarded Message
        </div>
      )}
      <div className="pn-msg__current">
        {isIssueThread && <div className="pn-msg__issue-thread" />}
        <Avatar
          size="small"
          id={uuid}
          title={userName}
          imgUrl={user?.avatar?.contentUrl}
        />

        <div className="pn-msg__main">
          <div className="pn-msg__content">
            <MessageInfo
              userName={userName}
              timetoken={envelope.timetoken as string}
              channel={envelope.channel}
              edited={Boolean(editedText)}
              seen={seen?.length || 0}
              delivered={receivers?.length || 0}
            />
            <DisplayMessage
              messageType={message?.type as MessageType}
              channel={envelope.channel}
              isEdit={isEdit}
              envelope={envelope}
              onCloseEdit={() => setIsEdit(false)}
            />
          </div>
          {isForwarded && (
            <div className="pn-msg__forwarded">
              <Avatar
                size="mini"
                id={forwardMessageUser?.id}
                title={forwardMessageUser?.fName}
                imgUrl={forwardMessageUser?.avatar?.contentUrl}
              />
              <div className="pn-msg__content">
                <MessageInfo
                  userName={forwardMessageUser?.fName}
                  timetoken={forwardMessage.timetoken as string}
                  channel={forwardMessage.channel}
                />
                <DisplayMessage
                  messageType={forwardMessage?.message?.type as MessageType}
                  channel={forwardMessage.channel}
                  isEdit={false}
                  envelope={forwardMessage}
                  onCloseEdit={() => setIsEdit(false)}
                  scrolledBottom={scrolledBottom}
                  scrollToBottom={scrollToBottom}
                />
              </div>
            </div>
          )}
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
                      const user = users?.[i.uuid];
                      return user ? user.fName : i.uuid;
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
            {isIssueThread && <div className="pn-msg__issue-thread" />}
            <Avatar
              size="small"
              id={uuid}
              title={userName}
              imgUrl={user?.avatar?.contentUrl}
            />

            <div className="pn-msg__main">
              <div className="pn-msg__content">
                <MessageInfo
                  userName={userName}
                  timetoken={envelope.timetoken as string}
                  channel={envelope.channel}
                  edited={Boolean(editedText)}
                  seen={seen?.length || 0}
                  delivered={receivers?.length || 0}
                />
                <DisplayMessage
                  messageType={message?.type as MessageType}
                  channel={envelope.channel}
                  isEdit={isEdit}
                  envelope={envelope}
                  onCloseEdit={() => setIsEdit(false)}
                />
              </div>
              {isForwarded && (
                <div className="pn-msg__forwarded">
                  <Avatar
                    size="mini"
                    id={forwardMessageUser?.id}
                    title={forwardMessageUser?.fName}
                    imgUrl={forwardMessageUser?.avatar?.contentUrl}
                  />
                  <div className="pn-msg__content">
                    <MessageInfo
                      userName={forwardMessageUser?.fName}
                      timetoken={forwardMessage.timetoken as string}
                      channel={forwardMessage.channel}
                    />
                    <DisplayMessage
                      messageType={forwardMessage?.message?.type as MessageType}
                      channel={forwardMessage.channel}
                      isEdit={false}
                      envelope={forwardMessage}
                      onCloseEdit={() => setIsEdit(false)}
                      scrolledBottom={scrolledBottom}
                      scrollToBottom={scrollToBottom}
                    />
                  </div>
                </div>
              )}
              <div className="pn-msg__extras">
                {enableReactions && reactions ? (
                  <div className="pn-msg__reactions">
                    {Object.entries(reactions)
                      .sort(([, a], [, b]) => b.length - a.length)
                      .map(([reaction, instances]) => {
                        const instancesLimit = 99;
                        const instancesLimited = instances.slice(
                          0,
                          instancesLimit
                        );
                        const instancesOverLimit =
                          instances.length - instancesLimited.length;
                        const userReaction = instances?.find(
                          (i) => i.uuid === pubnub.getUUID()
                        );
                        const userNames = instancesLimited.map((i) => {
                          const user = users?.[i.uuid];
                          return user ? user.fName : i.uuid;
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
              envelope={envelope}
              isOwn={isOwn}
              onEditMessage={() => setIsEdit(true)}
              setAddThreadMembersDrawerOpen={setAddThreadMembersDrawerOpen}
            />
          </div>
        }
      />
    </div>
  );
}

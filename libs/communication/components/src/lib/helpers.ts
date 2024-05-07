import { useRef, useEffect } from 'react';
import {
  MessagePayload,
  MessageEnvelope,
  MessageAction,
  getUserData,
  ChannelDetails,
  store,
} from '@zonofi/seller-rtk-store';
import Pubnub from 'pubnub';
import _ from 'lodash';
import { ChannelTypeEnum, MessageType } from '@zonofi/shared';

export const getNameInitials = (name: string): string => {
  if (!name || !name.length) return '';
  const nameSplit = name.split(' ').filter((x) => !_.isEmpty(x));
  const initials =
    nameSplit.length === 1
      ? nameSplit[0].substring(0, 2)
      : nameSplit[0][0] + nameSplit[1][0];
  return initials.toUpperCase();
};

export const getPredefinedColor = (uuid: string): string => {
  if (!uuid || !uuid.length) return '';
  const colors = [
    '#80deea',
    '#9fa7df',
    '#aed581',
    '#ce93d8',
    '#ef9a9a',
    '#ffab91',
    '#ffe082',
  ];
  const sum = uuid
    .split('')
    .map((c) => c.charCodeAt(0))
    .reduce((a, b) => a + b);
  return colors[sum % colors.length];
};

export const usePrevious = <T>(value: T): T | undefined => {
  const ref = useRef<T>();
  const isInitialRender = useRef(true);

  useEffect(() => {
    if (!isInitialRender.current) {
      ref.current = value;
    } else {
      isInitialRender.current = false;
    }
  }, [value]);

  return ref.current;
};

export function isFilePayload(message: MessagePayload): boolean {
  return (message as MessagePayload)?.media?.length !== 0;
}

export const setMessageDelivered = (
  pubnub: Pubnub,
  message: MessageEnvelope
) => {
  const pnuuid = pubnub.getUUID();
  const msguuid = message.publisher || message.uuid;
  const isDelivered = message.actions?.['status']?.['delivered']
    ?.map(({ uuid }) => uuid)
    ?.includes(pnuuid);
  if (pnuuid !== msguuid && !isDelivered) {
    pubnub.addMessageAction(
      {
        channel: message.channel,
        messageTimetoken: message.timetoken as string,
        action: { type: 'status', value: 'delivered' },
      },
      (status, response) => {
        if (status.error) {
          console.error(response);
        }
      }
    );
  }
};

export const setMessageSeen = async (
  pubnub: Pubnub,
  message: MessageEnvelope,
  currentChannel: string
) => {
  const pnuuid = pubnub.getUUID();
  const msguuid = message.publisher || message.uuid;
  const isDelivered = message.actions?.['status']?.['delivered']
    ?.map(({ uuid }) => uuid)
    ?.includes(pnuuid);

  const isSeen = message.actions?.['status']?.['seen']
    ?.map(({ uuid }) => uuid)
    ?.includes(pnuuid);
  if (
    pnuuid !== msguuid &&
    isDelivered &&
    !isSeen &&
    currentChannel === message.channel
  ) {
    pubnub.addMessageAction(
      {
        channel: message.channel,
        messageTimetoken: message.timetoken as string,
        action: { type: 'status', value: 'seen' },
      },
      (status, response) => {
        if (status.error) {
          console.error(response);
        }
      }
    );
  }
};

export const extractLinks = (text: string) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.match(urlRegex) || [];
};

export function findThreadIdByUUID(action: MessageAction, uuid: string) {
  const threadIds = Object.keys(action?.['thread'] || {});

  for (let i = 0; i < threadIds.length; i++) {
    const threadId = threadIds[i];
    const actions = action?.['thread'][threadId];

    for (let j = 0; j < actions.length; j++) {
      const action = actions[j];
      if (action.uuid === uuid) {
        return { threadId, timeToken: action.actionTimetoken as string };
      }
    }
  }

  return null;
}

export const isOwnMessage = (uuid: string, channel?: ChannelDetails) => {
  const userId = getUserData(store.getState()).id;
  const memberIds: string[] = [];
  if (channel && channel.type === ChannelTypeEnum.CUSTOMERTHREAD) {
    (channel.teamMembers || []).forEach((x) => memberIds.push(x?.userId || ''));
  }
  return userId === uuid || memberIds.includes(uuid);
};

export const updateMessageForThread = (
  envelope: MessageEnvelope
): MessagePayload => {
  const { message, actions } = envelope;
  const { text, type, media = [] } = message;
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const deletedMedia = Object.keys(actions?.['deletedMedia'] || {}) || [];

  const msgMedia = media.filter(
    (media) => !deletedMedia.includes(media._id || '')
  );

  const updatedMessage: MessagePayload = {
    ...message,
    text: editedText || text || '',
    media: msgMedia,
    sType: type,
    type: MessageType.ISSUE,
    chnType: 'TH',
  };

  return updatedMessage;
};

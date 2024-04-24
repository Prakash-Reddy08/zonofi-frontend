import { useRef, useEffect } from 'react';
import {
  MessagePayload,
  MessageEnvelope,
  MessageAction,
  getUserData,
  ChannelDetails,
} from '@zonofi/seller-rtk-store';
import {
  channelsApi,
  dispatch,
  getChannelById,
  getLastMessageTimeToken,
  getThreadById,
  store,
  updateLastMessageTimeToken,
  updateUnreadMessageCountsThreads,
  getThreadsSorted,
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

export const updateHistoryUnreadMessageCounts = async (
  pubNub: Pubnub,
  userId: string
) => {
  const localTimeStamp = await getUserLastMessageTimeToken(pubNub, userId);
  const channelsArray: any = [];
  const channelTimeTokensArray: any = [];
  let nextPageCode = '';
  let count = 1;
  let records: any = [];

  if (localTimeStamp) {
    do {
      count++;
      records = await getAllChannelMembershipsInfo(
        pubNub,
        userId,
        nextPageCode
      ).then((response) => {
        return response;
      });
      nextPageCode = records?.next;
      records &&
        records.data &&
        records.data.map((el: any) => {
          if (el.channel.id) {
            channelsArray.push(el.channel.id);
          }
          if (el.updated) {
            channelTimeTokensArray.push(
              el.custom.lastReadTimetoken ??
                Number(el.custom.lastMessageTimetoken)
            );
          }
        });
    } while (count <= Math.ceil(records?.totalCount / 100));

    if (channelsArray && channelTimeTokensArray) {
      addCountsAndThreadMessage(pubNub, channelsArray, channelTimeTokensArray); //
    }
  }
};
const getUserLastMessageTimeToken = async (pubNub: Pubnub, userId: string) => {
  const timeToken = getLastMessageTimeToken(store?.getState());
  if (timeToken) return timeToken;
  else {
    return new Promise((resolve, reject) => {
      pubNub.objects.getMemberships(
        {
          include: {
            channelFields: true,
            customFields: true,
            customChannelFields: true,
          },
        },
        (error, response) => {
          const defaultToken = new Date().getTime() - 3600 * 24 * 7 * 1000;
          if (response) {
            const { data, status } = response as any;
            if (status === 200) {
              const lastMessageTimetoken =
                (data && data[0]?.custom?.lastMessageTimetoken) || defaultToken;
              resolve(lastMessageTimetoken);
              dispatch(updateLastMessageTimeToken(lastMessageTimetoken));
            } else {
              resolve(defaultToken);
            }
          }
        }
      );
    });
  }
};
const getAllChannelMembershipsInfo = async (
  pubNub: Pubnub,
  userId: string,
  page?: string
) => {
  try {
    if (page) {
      const result = await pubNub.objects.getMemberships({
        uuid: userId,
        limit: 100,
        include: {
          totalCount: true,
          channelFields: true,
          customFields: true,
          customChannelFields: true,
        },
        page: {
          next: page,
        },
      });
      return result;
    } else {
      const result = await pubNub.objects.getMemberships({
        uuid: userId,
        limit: 100,
        include: {
          totalCount: true,
          channelFields: true,
          customFields: true,
          customChannelFields: true,
        },
      });
      return result;
    }
  } catch (status) {
    return null;
  }
};
const addCountsAndThreadMessage = async (
  pubNub: Pubnub,
  channelsArray: any,
  channelTimeTokensArray: any
) => {
  let channelsArrayLimit = [];
  let channelTimeTokensArrayLimit = [];

  for (let i = 0; i <= channelsArray.length; i++) {
    if (channelsArrayLimit.length <= 100) {
      channelsArrayLimit.push(channelsArray[i]);
      channelTimeTokensArrayLimit.push(channelTimeTokensArray[i]);
    }
    if (channelsArrayLimit.length === 100) {
      const recordsPubnubCount =
        await getAllChannelMembershipsInfoUnreadCountPubnub(pubNub, {
          channelsArray: channelsArrayLimit,
          channelTimetokensArray: channelTimeTokensArrayLimit,
        });
      console.log(channelsArrayLimit, channelTimeTokensArrayLimit);

      recordsPubnubCount?.channels &&
        (await updatePubnubCountsInStore(recordsPubnubCount));

      //threadOperations.getAllThreadsLastMessageTime(channelsArrayLimit);
      channelsArrayLimit = [];
      channelTimeTokensArrayLimit = [];
    }
  }

  //// Remaining channels call

  const recordsPubnubCount =
    await getAllChannelMembershipsInfoUnreadCountPubnub(pubNub, {
      channelsArray: channelsArrayLimit,
      channelTimetokensArray: channelTimeTokensArrayLimit,
    });

  recordsPubnubCount?.channels &&
    (await updatePubnubCountsInStore(recordsPubnubCount));

  //threadOperations.getAllThreadsLastMessageTime(channelsArrayLimit);
  channelsArrayLimit = [];
  channelTimeTokensArrayLimit = [];
};
const getAllChannelMembershipsInfoUnreadCountPubnub = async (
  pubNub: Pubnub,
  payload: any
) => {
  const { channelsArray, channelTimetokensArray } = payload;
  try {
    const result = await pubNub.messageCounts({
      channels: channelsArray,
      channelTimetokens: channelTimetokensArray,
    });

    return result;
  } catch (status) {
    console.log(status);
    return null;
  }
};
const updatePubnubCountsInStore = async (recordsPubnubCount: any) => {
  Object.entries(recordsPubnubCount?.channels).forEach(([key, value]) => {
    if ((value as number) > 0) {
      const channelStore = getChannelById(key);
      if (channelStore) {
        const keyId = key;
        const obj = {
          [keyId]: value,
        };
        // dispatch(updateUnreadMessageCounts(obj));
      } else {
        const threadStore = getThreadById(key);
        if (threadStore) {
          const keyId = key;
          const obj = {
            [keyId]: value,
          };
          dispatch(updateUnreadMessageCountsThreads(obj));
          getThreadsSorted();
        } else {
          dispatch(
            channelsApi.endpoints.getChannelMembers.initiate({
              id: key,
            })
          );
        }
      }
    }
  });
};

export const getPredefinedColor = (uuid: string): string => {
  if (!uuid || !uuid.length) return null;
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
    pubnub.addMessageAction({
      channel: message.channel,
      messageTimetoken: message.timetoken as string,
      action: { type: 'status', value: 'delivered' },
    });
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
    pubnub.addMessageAction({
      channel: message.channel,
      messageTimetoken: message.timetoken as string,
      action: { type: 'status', value: 'seen' },
    });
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
    channel.teamMembers?.forEach((x) => memberIds.push(x.userId));
  }
  return userId === uuid || memberIds.includes(uuid);
};

export const updateMessageForThread = (
  envelope: MessageEnvelope
): MessagePayload => {
  const { message, actions } = envelope;
  const { text, type, media } = message;
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const deletedMedia = Object.keys(actions?.['deletedMedia'] || {}) || [];

  const msgMedia = media?.filter((media) => !deletedMedia.includes(media._id));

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

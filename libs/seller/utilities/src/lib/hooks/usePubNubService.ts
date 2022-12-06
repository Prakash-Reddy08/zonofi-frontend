import {
  Channel,
  getUserData,
  addEvent,
  store,
  Event,
  updateLastMessageTimeToken,
  workspaceApi,
  updateMessagesWithoutChannelID,
  updateChannelsPropsById,
  dispatch,
  removeMessages,
  parseRemoveChannelMemberData,
  parseMakeMemberAsAdminData,
  getMessageById,
  updateChannel,
  getAllChannelIds,
  getFCMToken,
  updateMediaItems,
  Message,
} from '@zonofi/seller-rtk-store';
import * as channelsOperations from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePubNub } from 'pubnub-react';
import {
  NotificationMessages,
  NotificationTitle,
  parseAndDispatchAddChannelMessages,
  parseAndDispatchDeleteChannelMessages,
  parsePubNubMessage,
  updateHistoryUnreadMessageCounts,
} from '../functions';
import {
  ChannelMessagesDeleteProps,
  ChannelMessagesUpdateOrAddProps,
  Entity,
  MessageType,
} from '../types';

export const usePubNubService = () => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());
  const channelGroup = `${user?.id}_CGD`;
  const inboundChannel = `${user?.id}_inbound_v1`;

  const listener = {
    message: async (response: any) => {
      await processRealTimeMessages(
        response?.message?.entity,
        response?.timeToken
      );
    },
  };
  const addListenersAndSubscribers = async () => {
    pubNub.addListener(listener);

    pubNub.subscribe({
      channels: [`${user?.id}_zonofi_alerts`, inboundChannel],
      channelGroups: [channelGroup],
      withPresence: true,
    });
  };

  const updateUnreadMessageCounts = async () => {
    if (user) await updateHistoryUnreadMessageCounts(pubNub, user?.id);
  };

  const removeListenersAndSubscribers = () => {
    pubNub.removeListener(listener);
    pubNub.unsubscribeAll();
  };
  const processRealTimeMessages = async (entity: Entity, timeToken: number) => {
    await dispatch(updateLastMessageTimeToken(timeToken));
    return realTimeMessagesStack[entity?.messageType](entity, timeToken);
  };

  const fetchWorkspace = async () => {
    await dispatch(
      workspaceApi.endpoints.getWorkspace.initiate(undefined, {
        forceRefetch: true,
      })
    );
  };

  const processChannelMemberRemoved = (entity: Entity, timeToken: number) => {
    processTextMessages(entity, timeToken);
    if (entity?.data && user) {
      const channelData = parseRemoveChannelMemberData(
        entity?.data?.channelID,
        user?.id
      );
      channelData && dispatch(channelsOperations.updateChannel(channelData));
    }
  };

  const processTextMessages = async (entity: any, timeToken: number) => {
    if (user && entity?.data) {
      if (['DEL1', 'DEL2'].includes(entity?.storageStatus || entity?.sSts)) {
        dispatch(
          removeMessages({
            channelID: entity?.channelID || entity?.cId,
            ids: [entity?._id],
          })
        );
      }
      const { messages, channels } = parsePubNubMessage(
        [entity],
        timeToken,
        user?.id
      );
      if (!_.isEmpty(messages)) {
        const messagesMap: Message[] = [];
        messages?.messages.map((mes) => {
          const message = getMessageById(mes._id);
          if (!message) {
            messagesMap.push({
              ...mes,
              status: 'RCVD',
            });
          }
        });
        if (!_.isEmpty(messagesMap)) {
          await addChannelMessages(
            {
              channelID: channels[0].id,
              messages: messagesMap,
              updateCount: true,
              userId: user.id,
            },
            false,
            true
          );
        }
      }
    }
  };
  const processTimeLineMessages = (entity: Entity) => {
    entity?.data && dispatch(addEvent(entity?.data as Event));
  };

  const processChannelMemberUpdated = (entity: Entity, timeToken: number) => {
    processTextMessages(entity, timeToken);
    if (entity?.data?.role === 'admin' && user) {
      const channelData = parseMakeMemberAsAdminData(
        entity?.data?.channelID,
        user?.id
      );
      channelData && dispatch(channelsOperations.updateChannel(channelData));
    }
  };

  const getHistoryMessages = async (channel: Channel) => {
    if (user) {
      await pubNub.fetchMessages(
        {
          channels: [channel?.id],
          count: 20,
        },
        async (status, response) => {
          if (response && !_.isEmpty(response.channels)) {
            const channelData = filterHistoryMessages(
              response?.channels[channel?.id]
            );
            const { channels, messages, mediaItems } = parsePubNubMessage(
              channelData,
              channelData[0].timetoken,
              user.id
            );
            dispatch(
              updateMessagesWithoutChannelID({
                messages: messages.messages,
              })
            );
            dispatch(updateChannelsPropsById(channels));
            dispatch(updateMediaItems(mediaItems));
          }
        }
      );
    }
  };

  const filterHistoryMessages = (response: any) => {
    //TODO: Time being stuff
    const channelData = response
      ?.filter(
        (x: any) => x.message?.entity?.isChannel || x.message?.entity?._v === 2
      )
      ?.map((y: any) => y.message.entity);

    const delIds: string[] = _.uniq(
      channelData.map((x: any) => {
        if (['DEL1', 'DEL2'].includes(x.sSts || x.storageStatus)) {
          return x._id;
        }
      })
    );
    return channelData?.filter((x: any) => !delIds.includes(x._id));
  };

  const processWorkspaceInvite = () => {
    //TODO: InviteOperations
  };
  const processWorkspaceMemberRemoved = () => {
    fetchWorkspace();
    //TODO: InviteOperations
  };

  const addChannelMessages = async (
    args: ChannelMessagesUpdateOrAddProps,
    publish = true,
    receiverSide = false
  ) => {
    const processedArgs = parseAndDispatchAddChannelMessages(
      args,
      receiverSide
    );

    if (publish) {
      processedArgs?.messagesObj.map((msg: Message) => {
        if (
          processedArgs?.userId &&
          !(msg?.chnType === 'C' || msg?.chnType === 'P')
        ) {
          publishMessage(processedArgs?.userId, msg);
        }
      });
    }
  };

  const deleteChannelMessages = async (
    payload: ChannelMessagesDeleteProps,
    receiverSide = false
  ) => {
    if (user?.id) {
      parseAndDispatchDeleteChannelMessages(payload, user?.id, receiverSide);
      const messages = Object.values(payload.messagesMap);
      messages?.map((msg) => {
        if (user?.id && !(msg?.chnType === 'C' || msg?.chnType === 'P')) {
          publishMessage(user?.id, msg);
        }
      });
    }
  };

  const publishMessage = (userId: string, entity: Message) => {
    const channelNames = [];
    channelNames.push(entity.cId);
    // if (entity.media) {
    //   entity.media.map((x: any) => (x.path = ''));
    // }

    const message = {
      type: 'ChatMessage',
      pn_gcm: {},
      entity: entity,
    };

    let path = '';
    let params = {};
    const userMobile = '';
    const systemFirstName = '';
    const messageType = '';
    const imgUrl = '';

    path = '/Chat';
    params = {
      channelId: entity.cId,
    };
    const channelLen = channelNames.length;
    for (let index = 0; index < channelLen; index++) {
      const channelName = channelNames[index];

      if (channelName !== inboundChannel) {
        message.pn_gcm = {
          notification: {
            body: NotificationMessages(entity, 'fcm'),
            title: NotificationTitle(entity, 'fcm'),
            color: '#7ABB3E',
            priority: 'high',
            importance: 'high',
          },
          data: {
            path,
            params,
            userId,
            userMobile,
            systemFirstName,
            messageType,
            imgUrl,
            body: NotificationMessages(entity, 'fcm'),
            title: NotificationTitle(entity, 'fcm'),
          },
          android: {
            priority: 'high',
            importance: 'high',
          },
        };
      }

      pubNub.publish(
        {
          message,
          channel: channelName,
          sendByPost: false, // true to send via post
          storeInHistory: true, // override default storage options
        },
        (status, response) => {
          if (status.error) {
            // handle error
          }
        }
      );
    }
  };

  const connectPubnubToFCM = (fcmToken: string) => {
    const channels = getAllChannelIds().map((val) => val?.toString());
    pubNub.push
      .addChannels({
        channels: [inboundChannel, ...channels],
        device: fcmToken,
        pushGateway: 'gcm',
      })
      .then((value) =>
        console.log(
          'value-12',
          value,
          fcmToken,
          JSON.stringify(channels),
          'done'
        )
      );
  };

  const realTimeMessagesStack: {
    [K: string]: (entity: Entity, timeToken: number) => void;
  } = {
    [MessageType.TEXT_MESSAGE]: processTextMessages,
    [MessageType.TIMELINE]: processTimeLineMessages,
    [MessageType.CHANNEL_MEMBER_CREATED]: processTextMessages,
    [MessageType.CHANNEL_MEMBER_REMOVED]: processChannelMemberRemoved,
    [MessageType.CHANNEL_MEMBER_UPDATED]: processChannelMemberUpdated,
    [MessageType.WORK_SPACE_INVITE_SENT]: processWorkspaceInvite,
    [MessageType.WORK_SPACE_MEMBER_REMOVED]: processWorkspaceMemberRemoved,
  };

  return {
    addListenersAndSubscribers,
    removeListenersAndSubscribers,
    getHistoryMessages,
    updateUnreadMessageCounts,
    addChannelMessages,
    deleteChannelMessages,
    connectPubnubToFCM,
  };
};

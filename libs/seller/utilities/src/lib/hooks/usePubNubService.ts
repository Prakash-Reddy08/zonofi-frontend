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

  const processTextMessages = async (entity: Entity, timeToken: number) => {
    if (user && entity?.data) {
      if (['DEL1', 'DEL2'].includes(entity?.storageStatus ?? '')) {
        dispatch(
          removeMessages({ channelID: entity.channelID, ids: [entity?._id] })
        );
      }
      const { messages, channels } = parsePubNubMessage(
        [entity],
        timeToken,
        user?.id
      );
      if (!_.isEmpty(messages)) {
        const messagesMap: any[] = [];
        messages?.map((mes: any) => {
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
            const channelData = response?.channels[channel?.id]
              ?.filter(
                (x) =>
                  x.message?.entity.isChannel &&
                  !['DEL1', 'DEL2'].includes(x.message?.entity.storageStatus)
              )
              ?.map((y) => y.message.entity);

            const { channels, messages, mediaItems } = parsePubNubMessage(
              channelData,
              channelData[0].timetoken,
              user.id
            );
            dispatch(
              updateMessagesWithoutChannelID({
                messages: messages,
              })
            );
            dispatch(updateChannelsPropsById(channels));
            dispatch(updateMediaItems(mediaItems));
          }
        }
      );
    }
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
      processedArgs?.messagesObj.map((msg: any) => {
        if (
          processedArgs?.userId &&
          !(msg?.data?.channelType === 'C' || msg?.data?.channelType === 'P')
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
      messages?.map((msg: any) => {
        if (
          user?.id &&
          !(msg?.data?.channelType === 'C' || msg?.data?.channelType === 'P')
        ) {
          publishMessage(user?.id, msg);
        }
      });
    }
  };

  const publishMessage = (userId: string, entity: any) => {
    const channelNames = [];
    channelNames.push(entity.channelID);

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
      channelId: entity.channelID,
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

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
  updateMessages,
  addMessages,
  unreadMessegeCountChannel,
  getChannelById,
  unreadMessegeObjectUpdateInTree,
  MessageModel,
  dispatch,
  getWorkspaceId,
  removeMessages,
  usePublishMessageToChannelHierarchyMutation,
  parseRemoveChannelMemberData,
  parseMakeMemberAsAdminData,
  getMessageById,
  updateChannel,
  getAllChannelIds,
  getFCMToken,
} from '@zonofi/seller-rtk-store';
import * as channelsOperations from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePubNub } from 'pubnub-react';
import {
  NotificationMessages,
  NotificationTitle,
  parseMessageGetUpdatedData,
  processPubNubMessage,
  updateHistoryUnreadMessageCounts,
} from '../functions';
import {
  ChannelMessagesDeleteProps,
  ChannelMessagesUpdateOrAddProps,
  Entity,
  MessageType,
} from '../types';
import { ThreadTypesEnum } from '@zonofi/shared';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';

export const usePubNubService = () => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  const [fetch, response] = usePublishMessageToChannelHierarchyMutation();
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

  const processTextMessages = (entity: Entity, timeToken: number) => {
    if (user && entity?.data) {
      if (['DEL1', 'DEL2'].includes(entity?.storageStatus ?? '')) {
        dispatch(
          removeMessages({ channelID: entity.channelID, ids: [entity?._id] })
        );
      }
      const { messages, channels } = processPubNubMessage(
        [entity],
        timeToken,
        user?.id
      );
      if (!_.isEmpty(messages)) {
        const messagesMap: any[] = [];
        messages?.map((mes) => {
          const message = getMessageById(mes._id);
          if (!message) {
            messagesMap.push({
              ...mes,
              status: 'RCVD',
            });
          }
        });
        if (!_.isEmpty(messagesMap)) {
          addChannelMessages(
            {
              channelID: channels[0].id,
              messages: messagesMap,
              updateCount: true,
              userId: user.id,
            },
            false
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

            const { channels, messages } = processPubNubMessage(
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

  const addChannelMessages = (
    args: ChannelMessagesUpdateOrAddProps,
    publish = true
  ) => {
    const processedArgs = parseMessageGetUpdatedData(args);
    processChannelMessage(processedArgs);
    setTimeout(() => {
      processedArgs?.userId &&
        publish &&
        processMessagesToPubNub(
          processedArgs.messagesObj,
          processedArgs?.userId
        );
    }, 100);
  };

  const deleteChannelMessages = async (payload: ChannelMessagesDeleteProps) => {
    try {
      const userId = getUserData(store?.getState());
      const { channelID, messagesMap } = payload;
      for (const [key, value] of Object.entries(messagesMap)) {
        const msg = { ...(value as any) };
        msg.storageStatus = 'DEL2';
        msg.status = 'toBeSent';
        msg.channelType = msg.data.channelType;
        messagesMap[key] = msg;
      }
      await dispatch(
        updateMessages({
          channelID,
          messages: Object.values(messagesMap),
          userId,
        })
      );
      setTimeout(() => {
        userId && processMessagesToPubNub(Object.values(messagesMap), userId);
      }, 100);
    } catch (err) {
      console.log(err);
    }
  };

  const processChannelMessage = (args: {
    updatedData: any;
    messagesObj: any;
    channelIdMessage: any;
    latestMessage: any;
    userId?: string;
    channelType: string;
    messages: any;
  }) => {
    const {
      updatedData,
      messagesObj,
      channelIdMessage,
      latestMessage,
      userId,
      channelType,
      messages,
    } = args;

    messages.map((message: any) => {
      if (
        message.contentType === 'image' ||
        message.contentType === 'document'
      ) {
        // downloadMedia(this.msg, this.notification.shouldNotify);
        const media = [...message.data.items];
        const mediaIDs = message.data.items.map((item: any) => item.mediaID);
        message.data.items = mediaIDs;
        // dispatch(mediaOperations.updateMediaItems(media));
      }
    });

    if (latestMessage.threadId) {
      dispatch(
        updateMessages({
          channelID: channelIdMessage,
          messages: messagesObj,
          userId,
        })
      );
    } else {
      dispatch(
        addMessages({
          channelID: channelIdMessage,
          messages: messagesObj,
          userId,
        })
      );
    }

    if (channelType === ThreadTypesEnum.Thread) {
      // const record = {
      //   id: channelIdMessege,
      //   latestSentMessageTime,
      //   latestMessageId: latestMessage._id,
      //   textMessage:
      //     latestMessage.contentType === 'text'
      //       ? latestMessage.text
      //       : latestMessage.contentType,
      //   latestMessageTime: `${latestMessage.createdAt} `,
      // };
      // const thread = threadOperations.getThreadsById(updateData.id);
      // if (latestMessage.messageType === 'CLMC') {
      //   const getThread = await dispatch(
      //     threadOperations.getThreadById({
      //       id: updateData.id,
      //       unreadMessageCount: 0,
      //       messageType: latestMessage.messageType,
      //       messageSubType: latestMessage.messageSubType,
      //       textMessage:
      //         latestMessage.contentType === 'text'
      //           ? latestMessage.text
      //           : latestMessage.contentType,
      //       latestMessageTime: `${latestMessage.createdAt} `,
      //     })
      //   );
      //   @ts-ignore
      //   dispatch(threadOperations.updateThread(record));
      // } else if (thread) {
      //   const threadObj = {
      //     ...updateData,
      //     //@ts-ignore
      //     description: threadDescription ?? thread.description,
      //     textMessage:
      //       latestMessage.contentType === 'text'
      //         ? latestMessage.text
      //         : latestMessage.contentType,
      //     latestMessageTime: `${latestMessage.createdAt} `,
      //   };
      //   dispatch(threadOperations.updateThread(threadObj));
      // } else {
      //   dispatch(
      //     threadOperations.getThreadById({
      //       id: updateData.id,
      //       unreadMessageCount: updateData.unreadMessageCount,
      //     })
      //   );
      // }
      // unreadMessegeCountThread();
      // getThreadSorted();
    } else {
      // if (latestMessage.messageType === 'CLMC') {
      //   const getChannel = await dispatch(
      //     threadOperations.getThreadById({
      //       id: updateData.id,
      //       unreadMessageCount: 0,
      //     })
      //   );
      // }

      dispatch(updateChannel(updatedData));
      unreadMessegeCountChannel();
      const channel = getChannelById(updatedData.id);
      if (channel) {
        const updateDataChannel = {
          ...updatedData,
          customerGroupId: channel.customerGroupId,
        };
        unreadMessegeObjectUpdateInTree(updateDataChannel);
      }
    }
  };

  const sendMessages = (messages: any, userId: string) => {
    for (const msg of messages) {
      const copy = { ...msg };
      if (copy?.data?.items?.length) {
        copy.data = { items: [...copy.data.items] };
      }
      const memberIds = copy.memberIds;
      delete copy.memberIds;
      if (msg?.data?.channelType === 'C' || msg?.data?.channelType === 'P') {
        const obj = {
          channelId: msg?.channelID,
          channelType: msg?.data?.channelType,
          message: copy,
        };
        if (msg?.data?.channelType === 'C' && copy.repliedFor) {
          const replyMessageUID = uuidv4();
          const obj = {
            memberIds: memberIds,
            senderId: msg?.senderID,
            conversation: {
              message: {
                type: 'ChatMessage',
                //  entity: JSON.stringify(copy),
                entity: { ...copy, repliedFor: replyMessageUID },
              },
              // message: copy,
              repliedFor: {
                type: 'ChatMessage',
                //  entity: JSON.stringify(copy),
                entity: copy.repliedFor,
              },
            },
            workspaceId,
          };
          // const response = dispatch()
          // const response = await Api.post(
          //   `channels/publishToThread/${workspaceId}`,
          //   obj
          // );
          // fetch(obj);
          console.log('publish to thread', response?.data);
          // if (response.status === 200) {
          //   await dispatch(
          //     threadOperations.updateThreadRecords([response.data])
          //   );
          //   const { channelID } = copy;
          //   const ids = [copy._id];
          //   // dispatch(
          //   //   messagesOperations.updateMessages({
          //   //     channelID,
          //   //     messages: [{...repliedFor, threadId: response?.data?.id}],
          //   //   }),
          //   // );
          //   // dispatch(messagesOperations.removeQueueMessage(copy._id));
          //   // dispatch(messagesOperations.removeMessages({channelID, ids}));
          //   console.log(
          //     'thread path',
          //     `/admin/threads/chat?threadChannelID=${response?.data?.id}`
          //   );
          //   NavigationService.navigateToPath(
          //     `/admin/threads/chat?threadChannelID=${response?.data?.id}`
          //   );
          // }
        } else {
          fetch(obj);
          if (response && response.isSuccess) {
            const { channelID } = copy;
            const ids = [copy._id];

            if (['DEL1', 'DEL2'].includes(copy.storageStatus)) {
              dispatch(removeMessages({ channelID, ids }));
            } else {
              const msgoBJ = {
                status: 'sent',
                sentTime: Number(response.data.timetoken / 10000),
                _id: copy._id,
                storageStatus: 'U',
              };
              dispatch(
                updateMessages({
                  channelID,
                  messages: [msgoBJ],
                })
              );
            }
          }
        }
      } else {
        publishMessage(userId, copy);
      }
    }
  };

  function publishMessage(userId: string, entity: any) {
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
  }

  const processMessagesToPubNub = (
    messages: MessageModel[],
    userId: string
  ) => {
    sendMessages(messages, userId);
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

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
  updateChannel,
  unreadMessegeCountChannel,
  getChannelById,
  unreadMessegeObjectUpdateInTree,
  MessageModel,
  dispatch,
  getMediaItemById,
  updateMediaItem,
  getWorkspaceId,
  removeMessages,
  usePublishMessageToChannelHierarchyMutation,
  parseRemoveChannelMemberData,
  parseMakeMemberAsAdminData,
} from '@zonofi/seller-rtk-store';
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
  ChannelMessagesUpdateOrAddProps,
  Entity,
  Message,
  MessageType,
} from '../types';
import { ThreadTypesEnum } from '@zonofi/shared';
import { v4 as uuidv4 } from 'uuid';
import { useDispatch } from 'react-redux';
import moment from 'moment';

export const usePubNubService = () => {
  const pubNub = usePubNub();
  const user = getUserData(store.getState());
  const [fetch, response] = usePublishMessageToChannelHierarchyMutation();
  const channelGroup = `${user?.id}_CGD`;
  const inboundChannel = `${user?.id}_inbound_v1`;
  const listener = {
    message: (message: any) => {
      processRealTimeMessages(message.message, message?.timeToken);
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

  const processRealTimeMessages = (message: Message, timeToken: number) => {
    dispatch(updateLastMessageTimeToken(timeToken));
    switch (message?.entity?.messageType) {
      case MessageType.TIMELINE:
        processTimeLineMessages(message?.entity?.data as Event);
        break;
      case MessageType.TEXT_MESSAGE:
        processTextMessages(message?.entity, timeToken);
        break;
      case MessageType.CHANNEL_MEMBER_CREATED:
        processTextMessages(message?.entity, timeToken);
        fetchWorkspace();
        break;
      case MessageType.CHANNEL_MEMBER_REMOVED:
        processChannelMemberRemoved(message?.entity, timeToken);
        break;
      case MessageType.CHANNEL_MEMBER_UPDATED:
        processChannelMemberUpdated(message?.entity, timeToken);
        break;
      case MessageType.WORK_SPACE_MEMBER_UPDATED:
        processTextMessages(message?.entity, timeToken);
        fetchWorkspace();
        break;
      case MessageType.WORK_SPACE_INVITE_SENT:
        processWorkspaceInvite();
        break;
      case MessageType.WORK_SPACE_MEMBER_REMOVED:
        processWorkspaceMemberRemoved();
        break;
      default:
        break;
    }
  };

  const fetchWorkspace = async () => {
    await dispatch(
      workspaceApi.endpoints.getWorkspace.initiate(undefined, {
        forceRefetch: true,
      })
    );
  };

  const processChannelMemberUpdated = (entity: Entity, timeToken: number) => {
    processTextMessages(entity, timeToken);
    if (entity?.data?.role === 'admin') {
      const channelData = parseMakeMemberAsAdminData(
        entity.channelID,
        user?.id
      );
      dispatch(channelsOperations.updateChannel(channelData));
    }
  };

  const processChannelMemberRemoved = (entity: Entity, timeToken: number) => {
    processTextMessages(entity, timeToken);
    const channelData = parseRemoveChannelMemberData(
      entity?.channelID,
      user?.id
    );
    dispatch(channelsOperations.updateChannel(channelData));
  };

  const processTextMessages = (data: Entity, timeToken: number) => {
    if (user) {
      const { messages, channels } = processPubNubMessage(
        [data],
        timeToken,
        user?.id
      );
      // dispatch(
      //   updateMessagesWithoutChannelID({
      //     messages: messages,
      //   })
      // );
      // dispatch(updateChannelsPropsById(channels));
    }
  };
  const processTimeLineMessages = (data: Event) => {
    dispatch(addEvent(data));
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
              ?.filter((x) => x.message?.entity.isChannel)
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

  const addChannelMessages = (args: ChannelMessagesUpdateOrAddProps) => {
    console.log('PROPS123');
    const processedArgs = parseMessageGetUpdatedData(args);
    processChannelMessage(processedArgs);
    setTimeout(() => {
      processMessagesToPubnub(processedArgs.messagesObj, processedArgs.userId);
    }, 100);
  };

  const processChannelMessage = (args: {
    updatedData: any;
    messagesObj: any;
    channelIdMessege: any;
    latestMessage: any;
    userId: string;
    channeltype: string;
    messages: any;
  }) => {
    const {
      updatedData,
      messagesObj,
      channelIdMessege,
      latestMessage,
      userId,
      channeltype,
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
          channelID: channelIdMessege,
          messages: messagesObj,
          userId,
        })
      );
    } else {
      dispatch(
        addMessages({
          channelID: channelIdMessege,
          messages: messagesObj,
          userId,
        })
      );
    }

    if (channeltype === ThreadTypesEnum.Thread) {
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

      //TO-DO CHECK GOPAL
      // dispatch(updateChannel(updatedData));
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
    console.log('send messages entered 097787', messages);

    console.log('pubnub send messages entered', messages, userId);
    for (const msg of messages) {
      const copy = { ...msg };
      if (copy?.data?.items?.length) {
        copy.data = { items: [...copy.data.items] };
      }
      // if (!['DEL1', 'DEL2'].includes(copy.storageStatus)) {
      //  console.log('............sending messages', copy);
      let canPublish = true;

      const memberIds = copy.memberIds;
      delete copy.memberIds;

      if (!['DEL1', 'DEL2'].includes(copy.storageStatus)) {
        if (copy.contentType === 'image' || copy.contentType === 'document') {
          // for sending messages again which are not sent
          console.log('sending message images', copy);
          if (copy.messageSubtype === 'FRWD') {
            const media = [];
            for (const mediaID of copy.data.items) {
              console.log('sending message image 1', mediaID);
              const mediaItem = getMediaItemById(mediaID);
              console.log('sending message image 2', mediaItem);
              const mediaItemCopy = { ...mediaItem };
              mediaItemCopy.localPath = '';
              mediaItemCopy.isLoading = false;
              media.push(mediaItemCopy);
            }
            copy.data.items = media;
          } else {
            const media = [];
            const mediaData = copy.data.items;
            for (const mediaID of copy.data.items) {
              console.log('sending message image 1', mediaID);
              const mediaItem = getMediaItemById(mediaID);
              console.log('sending message image 2', mediaItem);

              if (
                mediaItem?.storageStatus === 'F' ||
                mediaItem?.storageStatus === 'UF'
              ) {
                dispatch(
                  //@ts-ignore
                  updateMediaItem({
                    mediaID: mediaItem?.mediaID,
                    isLoading: true,
                    storageStatus: 'P',
                  })
                );
              }

              const isUploaded = false;
              // isWeb()
              //   ? await mediaService.uploadMediaWeb(mediaItem)
              //   : await mediaService.uploadMedia(mediaItem);
              console.log('is Uploaded', isUploaded);
              if (isUploaded) {
                dispatch(
                  //@ts-ignore
                  updateMediaItem({
                    mediaID: mediaItem?.mediaID,
                    isLoading: false,
                    storageStatus: 'U',
                  })
                );
                // for receiver
                const mediaItemCopy = { ...mediaItem };
                mediaItemCopy.localPath = '';
                mediaItemCopy.isLoading = false;
                mediaItemCopy.storageStatus = 'P';
                media.push(mediaItemCopy);
              } else {
                canPublish = false;
                dispatch(
                  //@ts-ignore
                  updateMediaItem({
                    mediaID: mediaItem.mediaID,
                    isLoading: false,
                    storageStatus: 'UF',
                  })
                );
              }
            }
            copy.data.items = media;
          }
        }
      }

      if (canPublish) {
        if (msg?.data?.channelType === 'C' || msg?.data?.channelType === 'P') {
          const obj = {
            channelId: msg?.channelID,
            channelType: msg?.data?.channelType,
            message: copy,
          };
          if (msg?.data?.channelType === 'C' && copy.repliedFor) {
            // const replyMessageUID = uuidv4();
            // const workspaceId = getWorkspaceId(store?.getState());
            // const obj = {
            //   memberIds: memberIds,
            //   senderId: msg?.senderID,
            //   conversation: {
            //     message: {
            //       type: 'ChatMessage',
            //       //  entity: JSON.stringify(copy),
            //       entity: { ...copy, repliedFor: replyMessageUID },
            //     },
            //     // message: copy,
            //     repliedFor: {
            //       type: 'ChatMessage',
            //       //  entity: JSON.stringify(copy),
            //       entity: copy.repliedFor,
            //     },
            //   },
            //   workspaceId,
            // };
            // const response = await Api.post(
            //   `channels/publishToThread/${workspaceId}`,
            //   obj
            // );
            // console.log('publish to thread', response?.data);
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

            console.log(
              'customer group channels publishing to pubnub',
              response?.data
            );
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
      // }
      // else {
      //   let modifiedCopy;
      //   if (copy.storageStatus === 'DEL2') {
      //     modifiedCopy = {
      //       ...copy,
      //       text: `⊘ ${copy.user.firstName} deleted this message`,
      //     };
      //   }
      //   publishMessage(userId, modifiedCopy);
      // }
    }
  };

  function publishMessage(userId: string, copy: any) {
    console.log('msg in publish', copy);
    const channelNames = [];
    channelNames.push(copy.channelID);
    // channelNames.push(`inbound_${copy.user.id}_v3`);
    // channelNames.push('5f374a9e227a4a9e2d1ba5f2_5ee21868392079942741c237');

    // large message Object with more recipients.So,emptying it.
    const message = {
      type: 'ChatMessage',
      pn_gcm: {},
      //  entity: JSON.stringify(copy),
      entity: copy,
    };

    let path = '';
    let params = {};
    const userMobile = '';
    const systemFirstName = '';
    const messageType = '';
    const imgUrl = '';

    path = '/Chat';
    params = {
      channelId: copy.channelID,
    };

    // const offerChatFromPrivateChat = 'zono://Offers/Chat/:channelID',
    // const contactThread = 'zono://Chats/ContactThread/:contactThreadID'

    console.log('CHANNEL NAMES', channelNames);

    // channelNames.push('inbound_zonosystem_v3');
    const channelLen = channelNames.length;
    let countPublishes = 0;
    for (let index = 0; index < channelLen; index++) {
      const channelName = channelNames[index];
      console.log('PATH IN SENDOR', path);
      const pngcm = {
        notification: {
          body: NotificationMessages(copy, 'fcm'),
          title: NotificationTitle(copy, 'fcm'),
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
          body: NotificationMessages(copy, 'fcm'),
          title: NotificationTitle(copy, 'fcm'),
        },
        android: {
          priority: 'high',
          importance: 'high',
        },
      };
      console.log('PATH----------------', path, params);
      console.log('inbound channel', inboundChannel);
      console.log('chanel name', channelName);
      if (channelName !== inboundChannel) {
        message.pn_gcm = pngcm;
      } else {
        delete message.pn_gcm;
      }

      console.log('PUB NUG GCM', message);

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
          } else {
            countPublishes += 1;
            if (channelLen === countPublishes) {
              console.log('message Published w/ timetoken', copy);
              const { channelID } = copy;
              const ids = [copy._id];
              console.log('678', channelID, ids);
              // dispatch(messagesOperations.removeQueueMessage(copy._id));
              if (['DEL1', 'DEL2'].includes(copy.storageStatus)) {
                dispatch(removeMessages({ channelID, ids }));
              } else {
                // realmDispatch(
                //   updateMessage({
                //     status: 'sent',
                //     sentTime: Number(response.timetoken / 10000),
                //     _id: copy._id,
                //     storageStatus: 'U',
                //   }),
                // );
                const msg = {
                  status: 'sent',
                  sentTime: Number(response.timetoken / 10000),
                  _id: copy._id,
                  storageStatus: 'U',
                };
                dispatch(
                  updateMessages({
                    channelID,
                    messages: [msg],
                  })
                );
              }
            }

            trackPublishMsg(message, channelName);
          }
        }
      );
    }
    // }
  }

  function trackPublishMsg(message: any, channelName: string) {
    if (
      ![
        'inbound_zonosystem_v3',
        `inbound_${message.entity.user.id}_v3`,
      ].includes(channelName)
    ) {
      const recipients = [];
      if (message.entity.isChannel) {
        (message?.entity?.recipients || []).map((t) => {
          if (t.contact.id !== message.entity.user.id) {
            recipients.push(t.contact.mobile);
          }
        });
      } else {
        const recipientID = channelName.split('_')[1];
        message.entity.recipients.map((t) => {
          if (t.contact.id === recipientID) {
            recipients.push(t.contact.mobile);
          }
        });
      }

      let publishTime = moment().format();
      publishTime = publishTime.substring(0, publishTime.length - 6);
      // console.log('Analytics check', {
      //   messageID: message.entity._id,
      //   channelID: message.entity.channelID,
      //   sender_mobile: message.entity.user.mobile,
      //   recipients_mobile: recipients,
      //   publish_time: publishTime,
      //   recipient_count: message.entity.recipients.length - 1,
      //   message_type: message.entity.messageType,
      //   // is_group_message: message.entity.isCommunity,
      // });

      //   Analytics.track('message_publish', {
      //     messageID: message.entity._id,
      //     channelID: message.entity.channelID,
      //     sender_mobile: message.entity.user.mobile,
      //     recipients_mobile: recipients,
      //     publish_time: publishTime,
      //     recipient_count: message.entity.recipients.length - 1,
      //     message_type: message.entity.messageType,
      //     is_group_message: message.entity.isCommunity,
      //     is_offer: !!message.entity.dealID,
      //   });
    }
  }

  const processMessagesToPubnub = (
    messages: MessageModel[],
    userId: string
  ) => {
    sendMessages(messages, userId);
  };

  return {
    addListenersAndSubscribers,
    removeListenersAndSubscribers,
    getHistoryMessages,
    updateUnreadMessageCounts,
    addChannelMessages,
  };
};

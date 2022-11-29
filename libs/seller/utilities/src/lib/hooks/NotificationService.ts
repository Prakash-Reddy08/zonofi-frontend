import {
  addMessages,
  dispatch,
  getChannelById,
  MessageModel,
  unreadMessegeCountChannel,
  unreadMessegeObjectUpdateInTree,
  updateChannel,
  updateMessages,
} from '@zonofi/seller-rtk-store';
import { Strings, ThreadTypesEnum } from '@zonofi/shared';
import Pubnub from 'pubnub';
import {
  NotificationMessages,
  NotificationTitle,
  parseMessageGetUpdatedData,
} from '../functions';
import { ChannelMessagesUpdateOrAddProps, MessageType } from '../types';
import notifee from '@notifee/react-native';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';

export const addChannelMessages = (
  args: ChannelMessagesUpdateOrAddProps,
  publish = true,
  pubNub: Pubnub
) => {
  const processedArgs = parseMessageGetUpdatedData(args);
  processChannelMessage(processedArgs);
  setTimeout(() => {
    processedArgs?.userId &&
      publish &&
      processMessagesToPubNub(
        processedArgs.messagesObj,
        processedArgs?.userId,
        pubNub
      );
  }, 100);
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
    if (message.contentType === 'image' || message.contentType === 'document') {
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

const processMessagesToPubNub = (
  messages: MessageModel[],
  userId: string,
  pubNub: Pubnub
) => {
  sendMessages(messages, userId, pubNub);
};

const sendMessages = (messages: any, userId: string, pubNub: Pubnub) => {
  for (const msg of messages) {
    const copy = { ...msg };
    if (copy?.data?.items?.length) {
      copy.data = { items: [...copy.data.items] };
    }
    const memberIds = copy.memberIds;
    delete copy.memberIds;
    publishMessage(userId, copy, pubNub);
    //   if (msg?.data?.channelType === 'C' || msg?.data?.channelType === 'P') {
    //     const obj = {
    //       channelId: msg?.channelID,
    //       channelType: msg?.data?.channelType,
    //       message: copy,
    //     };
    //     if (msg?.data?.channelType === 'C' && copy.repliedFor) {
    //       const replyMessageUID = uuidv4();
    //       const obj = {
    //         memberIds: memberIds,
    //         senderId: msg?.senderID,
    //         conversation: {
    //           message: {
    //             type: 'ChatMessage',
    //             //  entity: JSON.stringify(copy),
    //             entity: { ...copy, repliedFor: replyMessageUID },
    //           },
    //           // message: copy,
    //           repliedFor: {
    //             type: 'ChatMessage',
    //             //  entity: JSON.stringify(copy),
    //             entity: copy.repliedFor,
    //           },
    //         },
    //         workspaceId,
    //       };
    //       // const response = dispatch()
    //       // const response = await Api.post(
    //       //   `channels/publishToThread/${workspaceId}`,
    //       //   obj
    //       // );
    //       // fetch(obj);
    //       // if (response.status === 200) {
    //       //   await dispatch(
    //       //     threadOperations.updateThreadRecords([response.data])
    //       //   );
    //       //   const { channelID } = copy;
    //       //   const ids = [copy._id];
    //       //   // dispatch(
    //       //   //   messagesOperations.updateMessages({
    //       //   //     channelID,
    //       //   //     messages: [{...repliedFor, threadId: response?.data?.id}],
    //       //   //   }),
    //       //   // );
    //       //   // dispatch(messagesOperations.removeQueueMessage(copy._id));
    //       //   // dispatch(messagesOperations.removeMessages({channelID, ids}));
    //       //   console.log(
    //       //     'thread path',
    //       //     `/admin/threads/chat?threadChannelID=${response?.data?.id}`
    //       //   );
    //       //   NavigationService.navigateToPath(
    //       //     `/admin/threads/chat?threadChannelID=${response?.data?.id}`
    //       //   );
    //       // }
    //     } else {
    //       fetch(obj);
    //       if (response && response.isSuccess) {
    //         const { channelID } = copy;
    //         const ids = [copy._id];

    //         if (['DEL1', 'DEL2'].includes(copy.storageStatus)) {
    //           dispatch(removeMessages({ channelID, ids }));
    //         } else {
    //           const msgoBJ = {
    //             status: 'sent',
    //             sentTime: Number(response.data.timetoken / 10000),
    //             _id: copy._id,
    //             storageStatus: 'U',
    //           };
    //           dispatch(
    //             updateMessages({
    //               channelID,
    //               messages: [msgoBJ],
    //             })
    //           );
    //         }
    //       }
    //     }
    //   } else {
    //     publishMessage(userId, copy);
    //   }
  }
};

function publishMessage(userId: string, entity: any, pubNub: Pubnub) {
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

    pubNub.publish(
      {
        message,
        channel: channelName,
        sendByPost: false, // true to send via post
        storeInHistory: true, // override default storage options
      },
      (status, response) => {
        console.log(status, response, 'notification status pubnub');
      }
    );
  }
}

const subscribeToFirebaseMessaging = () => {
  return;
};

const displayForegroundNotifications = async (
  message: FirebaseMessagingTypes.RemoteMessage,
  messageType: MessageType
) => {
  const channelId = await notifee.createChannel({
    id: `${Strings.NOTIFICATION_CHANNEL}_${messageType}`,
    name: messageType,
  });

  if (message) {
    await notifee.displayNotification({
      title: message.notification?.title,
      body: message.notification?.body,
      data: message.data,
      android: {
        color: AndroidColor.PURPLE,
        // style: { type: AndroidStyle.MESSAGING },
        channelId: channelId,
        actions: [
          {
            title: 'Reply',
            icon: 'https://my-cdn.com/icons/reply.png',
            pressAction: {
              id: 'reply',
            },
            input: true,
          },
        ],
      },
    });
  }
};

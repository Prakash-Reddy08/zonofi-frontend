import {
  addMessages,
  channelsApi,
  dispatch,
  getChannelById,
  getWorkspaceId,
  removeMessages,
  store,
  unreadMessegeCountChannel,
  unreadMessegeObjectUpdateInTree,
  updateChannel,
  updateMediaItems,
  updateMessages,
} from '@zonofi/seller-rtk-store';
import { ThreadTypesEnum } from '@zonofi/shared';
import {
  ChannelMessagesDeleteProps,
  ChannelMessagesUpdateOrAddProps,
  Entity,
} from '../types';
import { publishMediaItems } from './media-operations';
import { v4 as uuidv4 } from 'uuid';

export interface ChannelEntity {
  id: string;
  latestSentMessageTime: number;
}

export const parsePubNubMessage = (
  messages: Entity[],
  timeToken: string | number,
  userId: string
) => {
  const channelsData: any[] = [];
  const messagesData: any[] = [];
  let mediaData: any[] = [];

  for (let i = 0; i < messages.length; i++) {
    //some preprocessing is there: Yet To BE done

    if (
      messages[i].contentType === 'image' ||
      messages[i].contentType === 'document'
    ) {
      mediaData = [...mediaData, ...messages[i].data.items];
      const mediaIDs = messages[i].data.items.map((item: any) => item.mediaID);
      messages[i].data.items = mediaIDs;
    }
    messagesData.push(messages[i]);

    channelsData.push({
      id: messages[i].channelID,
      latestSentMessageTime:
        messages[i].senderID === userId ? messages[i].createdAt : null,
    });
  }

  return {
    channels: channelsData,
    messages: messagesData,
    mediaItems: mediaData,
  };
};

export const parseAndDispatchAddChannelMessages = (
  args: ChannelMessagesUpdateOrAddProps,
  receiverSide: boolean
) => {
  const { messages, updateCount, channelID, channelMsgType, userId } = args;
  let messagesObj;
  if (messages[0]?.oldMsgId && messages[0]?.data?.channelType !== 'TH') {
    messagesObj = [{ ...messages[0], _id: messages[0]?.oldMsgId }];
  } else {
    messagesObj = [{ ...messages[0] }];
  }
  const latestMessage = messagesObj[0];

  const channelType =
    channelMsgType ??
    latestMessage?.data?.channelType ??
    latestMessage?.data.items[0].channelType;
  const threadUpdateId = latestMessage?.data.channelId;

  const channelIdMessage = threadUpdateId ?? channelID;
  const data = getChannelById(channelID);
  // const data = channeltype == ThreadTypesEnum.Thread
  //     ? //@ts-ignore
  //       threadOperations.getThreadsById(channelID)
  //     : getChannelById(channelID);

  const latestSentMessageTime =
    latestMessage.senderID === userId ? latestMessage.createdAt : null;
  const oldUnreadMessageCount = data?.unreadMessageCount ?? 0;

  const updatedData: any = {
    id: channelIdMessage,
    latestMessageTime: latestMessage.createdAt,
    latestSentMessageTime,
    latestMessageId: latestMessage._id,
    unreadMessageCount: updateCount
      ? oldUnreadMessageCount + 1
      : oldUnreadMessageCount,
  };

  messages.map((message: any) => {
    if (message.contentType === 'image' || message.contentType === 'document') {
      const media = [...message.data.items];
      const mediaIDs = message.data.items.map((item: any) => item.mediaID);
      message.data.items = mediaIDs;
      dispatch(updateMediaItems(media));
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
  sendMessages(messagesObj, receiverSide);

  return {
    updatedData,
    messagesObj,
    channelIdMessage,
    latestMessage,
    userId,
    channelType,
    messages,
  };
};

export const parseAndDispatchDeleteChannelMessages = async (
  payload: ChannelMessagesDeleteProps,
  userId: string,
  receiverSide: boolean
) => {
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
  sendMessages(Object.values(messagesMap), receiverSide);
};

const sendMessages = async (messages: any, receiverSide = false) => {
  for (const msg of messages) {
    const message = { ...msg };
    if (message?.data?.items?.length) {
      message.data = { items: [...message.data.items] };
    }
    const memberIds = message.memberIds;
    delete message.memberIds;
    const { messageData, canPublish } = await publishMediaItems(
      message,
      receiverSide
    );
    if (canPublish) {
      if (msg?.data?.channelType === 'C' || msg?.data?.channelType === 'P') {
        if (msg?.data?.channelType === 'C' && messageData.repliedFor) {
          const workspaceId = getWorkspaceId(store.getState());

          const replyMessageUID = uuidv4();
          const obj = {
            memberIds: memberIds,
            senderId: msg?.senderID,
            conversation: {
              message: {
                type: 'ChatMessage',
                //  entity: JSON.stringify(copy),
                entity: { ...messageData, repliedFor: replyMessageUID },
              },
              // message: copy,
              repliedFor: {
                type: 'ChatMessage',
                //  entity: JSON.stringify(copy),
                entity: messageData.repliedFor,
              },
            },
            workspaceId,
          };
        } else {
          const requestObj = {
            channelId: msg?.channelID,
            channelType: msg?.data?.channelType,
            message: messageData,
          };
          const response: any = await dispatch(
            channelsApi.endpoints.publishMessageToChannelHierarchy.initiate(
              requestObj
            )
          );
          if (response.data) {
            const { channelID } = messageData;
            const ids = [messageData._id];

            if (['DEL1', 'DEL2'].includes(messageData.storageStatus)) {
              dispatch(removeMessages({ channelID, ids }));
            } else {
              const msgObj = {
                status: 'sent',
                sentTime: Number(response.data.timetoken / 10000),
                _id: messageData._id,
                storageStatus: 'U',
              };
              dispatch(
                updateMessages({
                  channelID,
                  messages: [msgObj],
                })
              );
            }
          } else {
            console.log(response, 'api error');
          }
        }
      } else {
        // publishMessage(userId, copy);
      }
    }
  }
};

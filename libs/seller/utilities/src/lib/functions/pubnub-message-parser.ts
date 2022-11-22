import {
  Channel,
  getChannelById,
  getUserData,
  MessageModel,
  store,
} from '@zonofi/seller-rtk-store';
import { ThreadTypesEnum } from '@zonofi/shared';
import { ChannelMessagesUpdateOrAddProps, Entity, Message } from '../types';

export interface ChannelEntity {
  id: string;
  latestSentMessageTime: number;
}

export const processPubNubMessage = (
  messages: Entity[],
  timeToken: string | number,
  userId: string
) => {
  const channelsData: any[] = [];
  const messagesData: any[] = [];

  for (let i = 0; i < messages.length; i++) {
    //some preprocessing is there: Yet To BE done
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
  };
};

export const parseMessageGetUpdatedData = (
  args: ChannelMessagesUpdateOrAddProps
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
  const threadSubtype = latestMessage?.data.channelSubType;
  const threadDescription = latestMessage?.data.description;

  const channelIdMessage = threadUpdateId ?? channelID;
  const data = getChannelById(channelID);
  // const data = channeltype == ThreadTypesEnum.Thread
  //     ? //@ts-ignore
  //       threadOperations.getThreadsById(channelID)
  //     : getChannelById(channelID);

  const latestSentMessageTime =
    latestMessage.senderID === userId ? latestMessage.createdAt : null;
  const oldUnreadMessageCount = data?.unreadMessageCount ?? 0;

  const updatedData = {
    id: channelIdMessage,
    latestMessageTime: latestMessage.createdAt,
    latestSentMessageTime,
    latestMessageId: latestMessage._id,
    unreadMessageCount: updateCount
      ? oldUnreadMessageCount + 1
      : oldUnreadMessageCount,
  };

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

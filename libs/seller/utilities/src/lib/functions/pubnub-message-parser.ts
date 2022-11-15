import { Channel } from '@zonofi/seller-rtk-store';
import { ThreadTypesEnum } from '@zonofi/shared';
import { FetchMessagesResponse } from 'pubnub';

export const processPubNubMessage = (
  messages: any[],
  channel: Channel,
  userId: string
) => {
  const channelsData: any = {};
  const messagesData: any = {};

  for (let i = 0; i < messages.length; i++) {
    const timeToken = messages[i].timetoken;
    let pMessage = { ...messages[i].message };
    pMessage.channelName = channel.id;

    if (
      pMessage?.entity?.oldMsgId &&
      pMessage?.entity?.data?.channelType !== ThreadTypesEnum.Thread
    ) {
      pMessage.entity = {
        ...pMessage.entity,
        data: {
          ...pMessage.entity.data,
          threadId: pMessage.entity.threadId,
        },
        threadId: pMessage.entity.threadId,
        _id: pMessage.entity.oldMsgId,
      };
    }

    if (pMessage.entity) {
      if (pMessage.data?.channelType === ThreadTypesEnum.Thread) {
        pMessage = {
          ...pMessage,
          entity: {
            ...pMessage.entity,
            channelID: pMessage.channelID,
            channelType: pMessage.data?.channelType,
          },
        };
      }
      let msg = {};
      pMessage.timetoken = timeToken;
      // if (!lastMsgTimetoken || timeToken < lastMsgTimetoken) {
      //   lastMsgTimetoken = timeToken;
      // }
      if (
        typeof pMessage.entity === 'string' ||
        pMessage.entity instanceof String
      ) {
        msg = JSON.parse(pMessage.entity);
      } else {
        msg = pMessage.entity;
      }
      pMessage.entity = msg;
    }
    // const _idMessage = pMessage?.entity?._id;
    messagesData[pMessage?.entity?._id] = pMessage;
    channelsData[pMessage.entity.channelID] = {
      id: pMessage.entity.channelID,
      latestSentMessageTime:
        pMessage.entity.senderID === userId ? pMessage.entity.createdAt : null,
    };
  }
  return { channelsData, messagesData };
};

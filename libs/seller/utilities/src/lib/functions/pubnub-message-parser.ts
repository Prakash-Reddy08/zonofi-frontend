import { Channel } from '@zonofi/seller-rtk-store';
import { ThreadTypesEnum } from '@zonofi/shared';
import { Entity } from '../types';

export interface ChannelEntity {
  id: string;
  latestSentMessageTime: number;
}

export const processPubNubMessage = (
  messages: Entity[],
  timetoken: string | number,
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

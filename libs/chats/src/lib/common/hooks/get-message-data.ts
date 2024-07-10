import { getAllChannelsAndThreads, store } from '@zonofi/seller-rtk-store';
import {
  Media,
  MessageEnvelope,
  MessageType,
  hash,
  theme,
  titleTruncate,
} from '@zonofi/common';
import { displayDateTime, isOwnMessage } from '@zonofi/pubnub-common';
import { startCase } from 'lodash';
import { useGetTemplateFromData } from './get-template';

type MessageVariant = 'sender' | 'receiver';

const getMessageVariant = (
  uuid: string,
  channelId?: string
): MessageVariant => {
  let isOwn = false;
  if (channelId) {
    const channel = getAllChannelsAndThreads(store.getState())?.[channelId];
    isOwn = isOwnMessage(uuid, channel);
  } else {
    isOwn = isOwnMessage(uuid);
  }
  return isOwn ? 'sender' : 'receiver';
};

const getUserNameColor = (title: string) => {
  const colors = theme.nameColors;
  const color = colors[hash(title, colors.length)];
  return color;
};

export const useGetMessageData = (envelope: MessageEnvelope) => {
  const {
    channel,
    message,
    uuid = '',
    actions,
    timetoken = 0,
  } = envelope || {};
  const {
    user,
    source,
    type = MessageType.TEXT,
    text,
    fileUrl,
    media = [],
    userDetails,
  } = message || {};
  const { id: userId = '', fName, firstName, mobile } = user || {};
  const variant = getMessageVariant(uuid, channel);
  const userNameColor = getUserNameColor(userId);
  const userName =
    fName || firstName || userDetails?.firstName || mobile?.slice(3) || '-';
  const isBot = userName === 'bot';
  const isWhatsapp = source === 'whatsapp';

  const getMediaUrl = (media: Media, url?: string, text?: string): Media => {
    if (url) {
      return { ...media, cUrl: url, text: text || '' };
    }
    return { ...media, text: text || '' };
  };

  const template = useGetTemplateFromData(message, timetoken as string);
  // console.log(timetoken, template);

  const delivered =
    actions?.['status']?.['delivered']?.map((val) => val.uuid).length || 0;
  const seen =
    actions?.['status']?.['seen']?.map((val) => val.uuid).length || 0;
  const msgTime = displayDateTime(String(timetoken), 'time');

  // const buttons = components.find((x) => x.type === 'BUTTONS')?.buttons || [];
  const buttons: any[] = [];
  const shortText = titleTruncate(startCase(text || type), 50);

  const isForwarded = type === MessageType.FORWARD;

  return {
    variant,
    userId,
    userName,
    avatarVariant: isBot ? 'bot' : isWhatsapp ? 'whatsapp' : 'user',
    userNameColor,
    delivered,
    seen,
    msgTime,
    buttons,
    shortText,
    template,
    isForwarded,
  };
};

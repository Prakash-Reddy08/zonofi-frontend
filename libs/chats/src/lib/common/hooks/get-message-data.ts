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
import { isEmpty, startCase } from 'lodash';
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

export const useGetMessageData = (envelope?: MessageEnvelope) => {
  const {
    channel,
    message,
    uuid = '',
    actions,
    timetoken = 0,
  } = envelope || {};
  const {
    template,
    user,
    source,
    type = MessageType.TEXT,
    data,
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

  const customTemplate = useGetTemplateFromData(
    type,
    [MessageType.TEXT, MessageType.WHATSAPP_TEMPLATE].includes(type)
      ? text
      : type === MessageType.MEDIA
      ? getMediaUrl(media[0], fileUrl, text)
      : { ...data, fileUrl }
  );
  const reqTemplate =
    (isEmpty(template) || type === MessageType.WHATSAPP_TEMPLATE
      ? customTemplate
      : template) || {};
  const { components = [] } = reqTemplate;
  console.log('customTemplate: ', customTemplate);
  const delivered =
    actions?.['status']?.['delivered']?.map((val) => val.uuid).length || 0;
  const seen =
    actions?.['status']?.['seen']?.map((val) => val.uuid).length || 0;
  const msgTime = displayDateTime(String(timetoken), 'time');
  // const msgTime = '';
  const buttons = components.find((x) => x.type === 'BUTTONS')?.buttons || [];
  const shortText = titleTruncate(startCase(text || type), 50);

  return {
    variant,
    userId,
    userName,
    avatarVariant: isBot ? 'bot' : isWhatsapp ? 'whatsapp' : 'user',
    userNameColor,
    components,
    delivered,
    seen,
    msgTime,
    buttons,
    shortText,
  };
};

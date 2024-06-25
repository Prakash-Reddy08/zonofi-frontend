import { ReactNode } from 'react';
import { getAllChannelsAndThreads, store } from '@zonofi/seller-rtk-store';
import { hash, theme } from '@zonofi/common';
import { AvatarVariant } from '../avatar';
import { displayDateTime, isOwnMessage } from '@zonofi/pubnub-common';
import { Components, Media, MessageEnvelope, MessageType } from '../schema';
import { useGetTemplateFromData } from './templates';
import { isEmpty } from 'lodash';

type TemplateComponentsType = 'header' | 'image' | 'body';
export type TemplateComponentsProps = Record<
  TemplateComponentsType,
  (component: Components) => ReactNode
>;

export const renderComponent = (
  component: Components,
  templates: TemplateComponentsProps
): ReactNode => {
  const { type, format, parameters = [] } = component;
  switch (type) {
    case 'HEADER':
      if (format === 'IMAGE' && parameters.length > 0) {
        return templates['image'](component);
      } else return templates['header'](component);
    case 'BODY':
      if (format === 'IMAGE' && parameters.length > 0) {
        return templates['image'](component);
      } else return templates['body'](component);
    default:
      return null;
  }
};

export const replacePlaceholders = (text: string, params: string[]) => {
  params.forEach((param, index) => {
    const placeholder = `{{${index + 1}}}`;
    text = text.split(placeholder).join(param);
  });
  return text;
};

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

export const useGetMessageTemplateData = (envelope: MessageEnvelope) => {
  const { channel, message, uuid = '', actions, timetoken } = envelope;
  const {
    template,
    user,
    source,
    type,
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
  const buttons = components.find((x) => x.type === 'BUTTONS')?.buttons || [];

  return {
    variant,
    userId,
    userName,
    avatarVariant: (isBot
      ? 'bot'
      : isWhatsapp
      ? 'whatsapp'
      : 'user') as AvatarVariant,
    userNameColor,
    components,
    delivered,
    seen,
    msgTime,
    buttons,
  };
};

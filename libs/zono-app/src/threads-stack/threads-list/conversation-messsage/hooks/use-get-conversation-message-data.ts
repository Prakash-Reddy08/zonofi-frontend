import { useCallback, useEffect, useMemo, useState } from 'react';
import { ConversationMessageCardProps } from '../conversation-message-card';
import {
  displayDateTime,
  GenerateLinkParams,
  getButtonsFromTemplate,
  getInteractiveTemplateWithButtons,
  getMediaTemplateFromObject,
  getNoIntentTemplate,
  getUnknownTemplateV2,
  getValidTemplate,
  interactiveSchema,
  Media,
  MessageType,
  MsgTemplate,
  NoIntentTemplate,
  noIntentTemplateSchema,
  TemplateButtons,
  textSchema,
} from '@zonofi/common';
import { isEmpty } from 'lodash';
import { generateMediaParams, useGetPresignedUrl } from '@zonofi/chats-common';
import { RedingtonMediaRequest } from '@zonofi/seller-rtk-store';

export const useGetConversationMessageData = ({
  pubnubMessage,
  timetoken,
  channelId,
}: ConversationMessageCardProps) => {
  const { getPresignedUrl } = useGetPresignedUrl();

  const {
    actionBy,
    user,
    source,
    type: msgType,
    text: msgText,
    userDetails,
    data,
    intent,
    template: originalTemplate = {},
    sType,
    media: msgMedia = [],
    fileUrl,
    _id: msgId,
    location = {},
    waConfig,
  } = pubnubMessage || {};

  const {
    id: userId = '',
    fName,
    firstName,
    mobile,
  } = actionBy || user || userDetails || data?.user || data?.userDetails || {};

  const [media, setMedia] = useState<Media[]>(msgMedia);

  const userName = fName || firstName || mobile?.slice(3) || '-';
  const isWhatsapp = source === 'whatsapp';
  const msgTime = displayDateTime(String(timetoken));
  let type: MessageType;
  if (
    msgType === MessageType.TYPEBOT ||
    msgType === MessageType.WHATSAPP_TEMPLATE
  ) {
    type = (intent as MessageType) ?? MessageType.TEXT;
  } else if (msgType === MessageType.ISSUE) {
    type = (sType as MessageType) ?? MessageType.TEXT;
  } else {
    type = (msgType as MessageType) ?? MessageType.TEXT;
  }

  useEffect(() => {
    if (!isEmpty(msgMedia)) {
      updateMediaUrl(msgMedia);
    }
  }, [msgMedia]);

  const updateMediaUrl = useCallback(
    async (media: Media[]) => {
      if (media.length) {
        try {
          const filePromises = media.map(async (file) => {
            const {
              path = '',
              cUrl = '',
              cntType = '',
              name = '',
              provider = '',
            } = file;
            if (provider === 'redington' || path || cUrl) return file;
            const presignedUrl = await getPresignedUrl({
              name: `/${name}`,
              cntType: cntType,
              method: 'get',
              channelId,
              messageId: msgId,
            });
            return { ...file, cUrl: presignedUrl };
          });
          const allFiles = await Promise.all(filePromises);
          setMedia(allFiles);
        } catch (error) {
          if (error) {
            console.error(error);
          }
        }
      }
    },
    [msgId]
  );

  const text = textSchema.safeParse(msgText).success ? msgText : undefined;

  const template = useMemo(() => {
    let result: {
      template: MsgTemplate;
      buttons: TemplateButtons[];
    } = {
      template: getUnknownTemplateV2(text ?? ''),
      buttons: [],
    };

    if (!isEmpty(originalTemplate)) {
      if (type === MessageType.INTERACTIVE) {
        if (interactiveSchema.safeParse(originalTemplate).success) {
          result = getInteractiveTemplateWithButtons(originalTemplate);
        }
      } else if (noIntentTemplateSchema.safeParse(originalTemplate).success) {
        const currentTemplate = Object.entries(
          originalTemplate as NoIntentTemplate
        )?.[0];
        const { caption, filename, url } = currentTemplate?.[1] || {};
        const type = currentTemplate?.[0] === 'document' ? 'document' : 'image';
        const temp = getNoIntentTemplate(url, type, caption, filename);
        result = { template: temp, buttons: [] };
      } else {
        result = {
          template: getValidTemplate(originalTemplate),
          buttons: getButtonsFromTemplate(originalTemplate),
        };
      }
    } else if (media.length > 0) {
      result = {
        template: getMediaTemplateFromObject(media, text ?? '', fileUrl),
        buttons: [],
      };
    }
    console.log('msgType_result-=-==--=<>>>', result);

    return result;
  }, [originalTemplate, type, text, media, fileUrl]);

  const generateFileUrlPayload = (
    mimeType: 'image' | 'document'
  ): GenerateLinkParams => {
    if (msgType === MessageType.MEDIA && media?.[0]?.provider === 'redington') {
      return {
        id: media?.[0]?._id,
        waConfigId: media?.[0]?.waConfigId || waConfig?.id,
      } as RedingtonMediaRequest;
    }
    const payload = generateMediaParams(
      msgType,
      data,
      mimeType,
      media[0],
      msgId
    );
    return payload;
  };

  const locationData = location
    ? {
        thumbnail: location.thumbnail,
        latitude: location.latitude,
        longitude: location.longitude,
      }
    : undefined;

  return {
    userId,
    userName,
    isWhatsapp,
    msgTime,
    msgType,
    locationData,
    generateFileUrlPayload,
    ...template,
  };
};

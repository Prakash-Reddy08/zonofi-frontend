import { useCallback, useEffect, useMemo, useState } from 'react';
import { displayDateTime } from '@zonofi/common/functions/datetime-operations';
import { getInteractiveTemplateWithButtons } from '@zonofi/common/functions/message-template-functions/get-interactive-template';
import { getUnknownTemplateV2 } from '@zonofi/common/functions/message-template-functions/get-unknown-template';
import { getNoIntentTemplate } from '@zonofi/common/functions/message-template-functions/get-no-intent-template';
import { getMediaTemplateFromObject } from '@zonofi/common/functions/message-template-functions/get-media-template';
import {
  getValidTemplate,
  getButtonsFromTemplate,
} from '@zonofi/common/functions/message-template-functions/get-valid-template';
import {
  Media,
  MessagePayload,
  MsgTemplate,
  NoIntentTemplate,
  TemplateButtons,
} from '@zonofi/common/schema/message/inferface';
import { interactiveSchema } from '@zonofi/common/schema/message/interactive-template-schema';
import { textSchema } from '@zonofi/common/schema/message/message-schema';
import { noIntentTemplateSchema } from '@zonofi/common/schema/message/template-schema';
import {
  getChannel,
  getUserAuthId,
  MsgStats,
  useAppSelector,
  useGetMessageMediaUrlMutation,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { MessageType } from '@zonofi/common/schema/message/enum';

export interface ConversationMessageProps {
  customerMessage: MessagePayload;
  timetoken: string;
  stats?: MsgStats;
  isInternalNote?: boolean;
  isWidgetChat?: boolean;
  chatId?: string;
  noteMessage?: {
    text: string;
  };
}

export const useGetConversationMessage = ({
  customerMessage,
  timetoken,
}: ConversationMessageProps) => {
  const channel = useAppSelector(getChannel);

  const [fetchMediaUrl] = useGetMessageMediaUrlMutation();
  const currentUserId = useAppSelector(getUserAuthId);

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
  } = customerMessage || {};

  const {
    id: userId = '',
    fName,
    firstName,
    mobile,
  } = actionBy || user || userDetails || data?.user || data?.userDetails || {};

  const [media, setMedia] = useState<Media[]>(msgMedia);

  const userName = fName || firstName || mobile || '-';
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

  const updateMediaUrl = useCallback(
    async (media: Media[]) => {
      if (media.length) {
        // Get channelId from message data first, then fallback to Redux store
        const messageChannelId = customerMessage?.cId;
        const channelId = messageChannelId || channel?.id;

        // Check if channelId is available before making API calls
        if (!channelId || channelId === 'undefined') {
          console.warn('ChannelId not available for media URL generation:', {
            messageChannelId,
            storeChannelId: channel?.id,
          });
          return;
        }

        try {
          const filePromises = media.map(async (file) => {
            const { path, cUrl, cntType, name, provider } = file;
            if (provider === 'redington' || path || cUrl) return file;
            const presignedUrl = await fetchMediaUrl({
              fileName: `/${name}`,
              type: cntType,
              contentType: cntType,
              method: 'get',
              channelId: channelId,
              messageId: msgId,
              userId: currentUserId,
            }).unwrap();
            return { ...file, cUrl: presignedUrl };
          });
          const allFiles = await Promise.all(filePromises);
          setMedia(allFiles);
        } catch (error) {
          console.error('Error fetching media URLs:', error);
        }
      }
    },
    [msgId, customerMessage?.cId, channel?.id, currentUserId, fetchMediaUrl]
  );

  useEffect(() => {
    if (!isEmpty(msgMedia)) {
      console.log('Processing media for message:', {
        msgId,
        msgMedia,
        channelId: customerMessage?.cId,
        storeChannelId: channel?.id,
      });
      updateMediaUrl(msgMedia);
    }
  }, [msgMedia, updateMediaUrl]);

  // Retry media URL generation when channel ID becomes available
  useEffect(() => {
    const messageChannelId = customerMessage?.cId;
    const channelId = messageChannelId || channel?.id;

    if (
      channelId &&
      channelId !== 'undefined' &&
      !isEmpty(msgMedia) &&
      media.length === 0
    ) {
      console.log(
        'ChannelId available, retrying media URL generation:',
        channelId
      );
      updateMediaUrl(msgMedia);
    }
  }, [
    customerMessage?.cId,
    channel?.id,
    msgMedia,
    media.length,
    updateMediaUrl,
  ]);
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

    return result;
  }, [originalTemplate, type, text, media, fileUrl]);

  // console.log(timetoken, originalTemplate, template.template);

  return {
    userId,
    userName,
    isWhatsapp,
    msgTime,
    ...template,
    msgId: customerMessage._id,
  };
};

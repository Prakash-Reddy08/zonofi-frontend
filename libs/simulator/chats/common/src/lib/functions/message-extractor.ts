import { WidgetMessageEnvelope, MessageType, textSchema } from '@zonofi/common';
import { ExtractedMessageProperties } from '../types';

export const extractMessageProperties = (
  envelope: WidgetMessageEnvelope
): ExtractedMessageProperties => {
  const { message, channel: channelId, actions } = envelope || {};
  const {
    template: originalTemplate = {},
    text: msgText = '',
    data,
    type: mType,
    media = [],
    inviteId,
    sType,
    intent,
    fileUrl,
    formAnswerId,
    formId,
  } = message || {};

  return {
    originalTemplate,
    text: textSchema.safeParse(msgText).success ? msgText : '',
    data: data as any,
    type:
      (mType === MessageType.TYPEBOT
        ? intent
        : mType === MessageType.ISSUE
          ? sType || mType
          : mType) || MessageType.TEXT,
    media,
    inviteId,
    fileUrl,
    formAnswerId,
    formId,
    channelId,
    actions,
  };
};

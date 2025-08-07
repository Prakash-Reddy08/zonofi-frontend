import { displayDateTime } from '@zonofi/common/functions/datetime-operations';
import { getInteractiveTemplateWithButtons } from '@zonofi/common/functions/message-template-functions/get-interactive-template';
import { getUnknownTemplate } from '@zonofi/common/functions/message-template-functions/get-unknown-template';
import { getNoIntentTemplate } from '@zonofi/common/functions/message-template-functions/get-no-intent-template';
import {
  getValidTemplate,
  getButtonsFromTemplate,
} from '@zonofi/common/functions/message-template-functions/get-valid-template';
import {
  MessagePayload,
  MsgTemplate,
  NoIntentTemplate,
  TemplateButtons,
} from '@zonofi/common/schema/message/inferface';
import { interactiveSchema } from '@zonofi/common/schema/message/interactive-template-schema';
import { textSchema } from '@zonofi/common/schema/message/message-schema';
import { noIntentTemplateSchema } from '@zonofi/common/schema/message/template-schema';
import { MessageType } from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';

export interface ConversationMessageProps {
  message: MessagePayload;
  timetoken: string;
}

export const useGetConversationMessage = ({
  message,
  timetoken,
}: ConversationMessageProps) => {
  const {
    _id: msgId,
    rFor,
    user,
    source,
    type: msgType,
    text: msgText,
    userDetails,
    data,
    sId,
    intent,
    waConfig,
    waGroup,
    media = [],
    template: originalTemplate = {},
    sType,
  } = message || {};

  const {
    id: userId = '',
    fName,
    firstName,
    mobile,
  } = user || userDetails || data?.user || data?.userDetails || {};
  const userName = fName || firstName || mobile?.slice(3) || '-';
  const isWhatsapp = source === 'whatsapp';
  const msgTime = displayDateTime(String(timetoken), 'time');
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
  const text = textSchema.safeParse(msgText).success ? msgText : '';

  let template: { template: MsgTemplate; buttons: TemplateButtons[] } = {
    template: getUnknownTemplate(text ?? ''),
    buttons: [],
  };

  console.log('before =======>', originalTemplate, template.template);

  if (!isEmpty(originalTemplate)) {
    if (type === MessageType.INTERACTIVE) {
      if (interactiveSchema.safeParse(originalTemplate).success) {
        template = getInteractiveTemplateWithButtons(originalTemplate);
      }
    } else if (noIntentTemplateSchema.safeParse(originalTemplate).success) {
      const currentTemplate = Object.entries(
        originalTemplate as NoIntentTemplate
      )?.[0];
      const { caption, filename, url } = currentTemplate?.[1] || {};
      const type = currentTemplate?.[0] === 'document' ? 'document' : 'image';
      const temp = getNoIntentTemplate(url, type, caption, filename);
      template = { template: temp, buttons: [] };
    } else {
      template = {
        template: getValidTemplate(originalTemplate),
        buttons: getButtonsFromTemplate(originalTemplate),
      };
    }
  }

  return { userId, userName, isWhatsapp, msgTime, ...template };
};

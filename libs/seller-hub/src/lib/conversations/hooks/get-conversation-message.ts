import { displayDateTime } from '@zonofi/common/functions/datetime-operations';
import { getInteractiveTemplateWithButtons } from '@zonofi/common/functions/message-template-functions/get-interactive-template';
import { getUnknownTemplate } from '@zonofi/common/functions/message-template-functions/get-unknown-template';
import {
  MessageEnvelope,
  MsgTemplate,
  TemplateButtons,
} from '@zonofi/common/schema/message/inferface';
import { interactiveSchema } from '@zonofi/common/schema/message/interactive-template-schema';
import { textSchema } from '@zonofi/common/schema/message/message-schema';
import { MessageType } from '@zonofi/zono-money-store';

export const useGetConversationMessage = (envelope: MessageEnvelope) => {
  const {
    channel,
    message,
    uuid = '',
    publisher = '',
    actions,
    timetoken = 0,
  } = envelope || {};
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
    template: getUnknownTemplate(''),
    buttons: [],
  };

  if (type === MessageType.INTERACTIVE) {
    if (interactiveSchema.safeParse(originalTemplate).success) {
      template = getInteractiveTemplateWithButtons(originalTemplate);
    }
  }

  console.log({ userId, userName, isWhatsapp, msgTime });

  return { userId, userName, isWhatsapp, msgTime, ...template };
};

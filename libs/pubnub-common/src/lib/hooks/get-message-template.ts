import { isEmpty } from 'lodash';
import { messageTemplateSchema } from '../schema';
import { MsgTemplate } from '../types';
import { MessagePayload } from '@zonofi/common';

export const getMessageTemplate = (message: MessagePayload): MsgTemplate => {
  const { template } = message;

  if (
    template &&
    !isEmpty(template) &&
    messageTemplateSchema.safeParse(template).success
  )
    return template as unknown as MsgTemplate;
  return {};
};

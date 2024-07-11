import { MessagePayload } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { messageTemplateSchema } from '../schema';
import { MsgTemplate } from '../types';

export const getMessageTemplate = (message: MessagePayload): MsgTemplate => {
  const { template } = message;

  const validateTemplate = messageTemplateSchema.safeParse(template);

  if (template && !isEmpty(template) && validateTemplate.success)
    return template as unknown as MsgTemplate;
  return {};
};

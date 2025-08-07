import { isEmpty } from 'lodash';
import { MsgTemplate } from '../../schema/message/inferface';
import { getTextTemplate } from './get-text-template';

export const getUnknownTemplate = (text: string): MsgTemplate => {
  if (!isEmpty(text)) return getTextTemplate(text);
  return {
    unknown: {
      params: [],
      components: [
        { type: 'BODY', text: 'Content for this message is unavailable' },
      ],
    },
  };
};

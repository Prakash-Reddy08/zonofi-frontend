import { Strings } from '../constants';

export const getModifiedErrorMessage = (
  response: any,
  defaultMsg = Strings.SOMETHING_WENT_WRONG
) => {
  let message = defaultMsg;

  if (typeof response?.message === 'string') message = response?.message;

  if (typeof response?.message?.message === 'string')
    message = response?.message.message;

  if (Array.isArray(response?.message?.message))
    message = response?.message.message.join('\n');

  return message;
};

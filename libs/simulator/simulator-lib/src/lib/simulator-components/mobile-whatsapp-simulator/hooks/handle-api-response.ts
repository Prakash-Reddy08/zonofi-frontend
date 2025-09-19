import { MessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';
import { MessageType } from '@zonofi/simulator-common/schema/message/enum';
import {
  dispatch,
  updateChatId,
  updateCustomer,
  updateGotCustomerDetails,
  updateShowTypingIndicator,
  upsertMessage,
} from '@zonofi/simulator-store';
import { v4 as uuidv4 } from 'uuid';

export const handleApiResponse = (
  response: any,
  chatId: string,
  workspaceId: string
) => {
  dispatch(updateShowTypingIndicator(false));

  if (response.chatId) {
    dispatch(updateChatId(response.chatId));
  }

  if (response.data) {
    const incomingMessage: MessageEnvelope = {
      channel: chatId || response.chatId || '',
      timetoken: Date.now() + '0000',
      message: {
        sId: workspaceId,
        _id: uuidv4(),
        type: response.data[0].type || MessageType.TEXT,
        text: response.data[0].text?.body || '',
      },
    };
    dispatch(upsertMessage(incomingMessage));
  }

  if (response.customer) {
    dispatch(updateGotCustomerDetails(true));
    dispatch(updateCustomer(response.customer));
  }
};

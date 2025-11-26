import {
  WidgetMessageEnvelope,
  MessagePayload,
  MessageType,
} from '@zonofi/simulator-common';
import { getUserData, store } from '@zonofi/simulator-store';
import { v4 as uuidv4 } from 'uuid';

export const updateMessageOnAction = (
  action: 'issue' | 'forward',
  envelope: WidgetMessageEnvelope
): MessagePayload => {
  const userDetails = getUserData(store.getState());
  const { message, actions, channel } = envelope || {};

  const { text, type, media = [], user, _id: msgId, data } = message || {};
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const deletedMedia = Object.keys(actions?.['deletedMedia'] || {}) || [];

  const msgMedia = media
    .filter((media) => !deletedMedia.includes(media._id || ''))
    .map(({ _id, cntType, name }) => ({ _id, cntType, name }));

  const updatedMessage: MessagePayload = {
    ...message,
    _id: uuidv4() as string,
    text: editedText || text || '',
    media: msgMedia,
    sType: type,
    type: action === 'forward' ? MessageType.FORWARD : MessageType.ISSUE,
    user:
      action === 'forward'
        ? {
            firstName: userDetails?.firstName,
            lastName: userDetails?.lastName,
            mobile: userDetails?.mobile,
            email: userDetails?.email,
            id: userDetails?.id,
          }
        : user,
    data: { ...data, channel, messageId: msgId },
  };

  return updatedMessage;
};

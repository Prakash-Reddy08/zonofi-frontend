import { MessageEnvelope, MessagePayload, MessageType } from '@zonofi/common';
import { getUserData, store } from '@zonofi/seller-rtk-store';
import uuid from 'react-native-uuid';

export const updateMessageOnAction = (
  action: 'issue' | 'forward',
  envelope: MessageEnvelope
): MessagePayload => {
  const userDetails = getUserData(store.getState());
  const { message, actions, channel } = envelope || {};

  const { text, type, media = [], user, _id: msgId } = message || {};
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const deletedMedia = Object.keys(actions?.['deletedMedia'] || {}) || [];

  const msgMedia = media
    .filter((media) => !deletedMedia.includes(media._id || ''))
    .map(({ _id, cntType, name }) => ({ _id, cntType, name }));

  const updatedMessage: MessagePayload = {
    ...message,
    _id: uuid.v4() as string,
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
    data: {
      channel,
      messageId: msgId,
    },
  };

  return updatedMessage;
};

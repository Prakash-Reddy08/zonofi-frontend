import { WidgetMessageEnvelope } from '@zonofi/simulator-common';
import { usePubNub } from 'pubnub-react';

interface Props {
  envelope: WidgetMessageEnvelope;
  onCloseEdit?: () => void;
}

export const useEditMessage = (props: Props) => {
  const { envelope, onCloseEdit } = props;
  const pubnub = usePubNub();

  const { actions, message, timetoken, channel } = envelope || {};
  const { text: msgText } = message || {};
  const messageUpdated = actions?.['updated'] || {};
  const editTimeToken = Object.values(messageUpdated)?.[0]?.[0]
    .actionTimetoken as string;
  const editedText = (
    Object.entries(messageUpdated).pop() || []
  ).shift() as string;
  const initialText = editedText || msgText || '';
  const deletedMediaIds = Object.keys(actions?.['deletedMedia'] || {}) || [];

  const deleteMedia = async (mediaId: string) => {
    await pubnub.addMessageAction({
      channel: channel || '',
      messageTimetoken: String(timetoken),
      action: { type: 'deletedMedia', value: mediaId },
    });
  };

  const onEditMessage = async (text: string, mediaIds: string[]) => {
    try {
      if (text !== initialText) {
        if (editedText) {
          await pubnub.removeMessageAction({
            channel: channel || '',
            messageTimetoken: String(timetoken),
            actionTimetoken: String(editTimeToken),
          });
        }
        await pubnub.addMessageAction({
          channel: channel || '',
          messageTimetoken: String(timetoken),
          action: { type: 'updated', value: text },
        });
      }
      if (mediaIds.length !== deletedMediaIds.length) {
        await Promise.all(
          mediaIds
            .filter((id) => !deletedMediaIds.includes(id))
            .map(deleteMedia)
        );
      }
      onCloseEdit && onCloseEdit();
    } catch (error) {
      console.error(error);
    }
  };

  return { onEditMessage };
};

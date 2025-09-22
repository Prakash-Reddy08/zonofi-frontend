import {
  ChannelTypeEnum,
  getChannelById,
  useAppSelector,
} from '@zonofi/simulator-store';
import { usePublishMessage } from './publish-message';
import { updateMessageOnAction } from '../functions';
import { MessageEnvelope } from '@zonofi/simulator-common';

export const useForwardMessage = (envelope: MessageEnvelope) => {
  const { channel = '' } = envelope || {};
  const currentChannel = useAppSelector(getChannelById(channel));
  const { type: channelType } = currentChannel || {};
  const { publishMessage } = usePublishMessage();
  const message = updateMessageOnAction('forward', envelope);

  const forwardMessage = (selectedIds: string[]) => {
    if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
      publishMessage(channel, message, selectedIds);
    } else {
      Promise.all(
        selectedIds.map(async (id) => await publishMessage(id, message))
      );
    }
  };

  return { forwardMessage };
};

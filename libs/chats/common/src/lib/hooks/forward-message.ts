import {
  ChannelTypeEnum,
  getChannelById,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { usePublishMessage } from './publish-message';
import { updateMessageOnAction } from '../functions';
import { MessageEnvelope } from '@zonofi/common';

export const useForwardMessage = (envelope: MessageEnvelope) => {
  const { channel = '' } = envelope || {};
  const currentChannel = useAppSelector(getChannelById(channel));
  const { type: channelType } = currentChannel || {};
  const { publishMessage } = usePublishMessage();
  const message = updateMessageOnAction('forward', envelope);

  const forwardMessage = (selectedIds: string[]) => {
    if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
      publishMessage({ channelId: channel, message, inviteIds: selectedIds });
    } else {
      Promise.all(
        selectedIds.map(
          async (id) => await publishMessage({ channelId: id, message })
        )
      );
    }
  };

  return { forwardMessage };
};

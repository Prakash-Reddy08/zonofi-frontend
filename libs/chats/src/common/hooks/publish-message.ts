import { MessagePayload } from '@zonofi/common';
import {
  ChannelTypeEnum,
  dispatch,
  getAllChannelsAndThreads,
  getUserData,
  getWorkspaceId,
  PublishMessagePayload,
  PublishToBotRes,
  store,
  updateScrollToBottom,
  upsertMessage,
  usePublishMessageMutation,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import { updateChannelMetaData } from '../functions';

export const usePublishMessage = () => {
  const pubnub = usePubNub();
  const [publish] = usePublishMessageMutation();
  const [publishToBot] = usePublishToBotMutation();
  const user = getUserData(store.getState());
  const uuid = user.id;
  const allChannels = getAllChannelsAndThreads(store.getState());
  const workspaceId = getWorkspaceId(store.getState());

  const publishMessage = async (
    channel: string,
    message: MessagePayload,
    inviteIds?: string[]
  ) => {
    const currentChannel = allChannels[channel];
    const { type: channelType, sellerWorkspaceId } = currentChannel || {};
    const isThread = channelType?.includes('TH');

    try {
      if (channelType === ChannelTypeEnum.CUSTOMERTHREAD || !isThread) {
        const payload: PublishMessagePayload = {
          sellerWorkspaceId: sellerWorkspaceId || workspaceId,
          message: { ...message, source: 'system' },
        };
        if (inviteIds?.length) payload.inviteIds = inviteIds;
        else payload.channelId = channel;
        await publish(payload)
          .unwrap()
          .then(() => {
            dispatch(updateScrollToBottom(true));
          });
      } else {
        dispatch(
          upsertMessage({
            channel,
            message,
            timetoken: Date.now() + '0000',
            publisher: uuid,
          })
        );
        pubnub.publish({ channel, message }, async function (status) {
          if (!status.error) {
            await updateChannelMetaData(
              pubnub,
              channel,
              message.text || message.type
            );
            dispatch(updateScrollToBottom(true));
          }
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const publishBotMessage = async (
    sellerWorkspaceId: string,
    message: any,
    onSuccess?: (params?: PublishToBotRes) => void,
    onError?: (error?: any) => void
  ) => {
    const formData = new FormData();

    formData.append('activity', JSON.stringify(message));
    publishToBot({
      body: { formData, sellerWorkspaceId },
    })
      .unwrap()
      .then((res) => {
        onSuccess && onSuccess(res);
        dispatch(updateScrollToBottom(true));
      })
      .catch((err) => {
        console.log(err);
        onError && onError(err);
      });
  };

  return { publishMessage, publishBotMessage };
};

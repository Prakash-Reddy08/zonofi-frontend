import {
  getWorkspaceId,
  store,
  useUpdateThreadLastVisitTimeMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { usePubNub } from 'pubnub-react';

interface LastVisitRequest {
  channelId: string;
  isCustomerThread: boolean;
}

export const useUpdateLastVisitedTime = () => {
  const pubnub = usePubNub();
  const workspaceId = getWorkspaceId(store.getState());
  const [post] = useUpdateThreadLastVisitTimeMutation();

  const updateLastVisitOnPubnub = (channelId: string) => {
    if (!isEmpty(channelId)) {
      try {
        pubnub.objects.setMemberships({
          uuid: pubnub.getUUID(),
          channels: [
            {
              id: channelId,
              custom: {
                last_message_time_token: Date.now() + '0000',
              },
            },
          ],
        });
      } catch (error) {
        console.error(error);
      }
    }
  };

  const updateLastVisit = ({
    channelId,
    isCustomerThread,
  }: LastVisitRequest) => {
    if (!isEmpty(channelId)) {
      post({ channels: [channelId], sellerWorkspaceId: workspaceId });
      if (!isCustomerThread) {
        updateLastVisitOnPubnub(channelId);
      }
    }
  };

  return { updateLastVisit };
};

import {
  ChannelDetails,
  dispatch,
  getAllChannelsAndThreads,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  updateCurrentChannel,
  updateUnreadMessageCount,
  upsertChannel,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import { updateLastVisitTimetoken } from '../functions';
import { useEffect, useState } from 'react';
import { isUndefined } from 'lodash';

interface GetChannelDetailsProps {
  onSuccess?: (data?: ChannelDetails) => void;
  onError?: () => void;
}

export const useGetChannelDetails = (props: GetChannelDetailsProps) => {
  const pubnub = usePubNub();
  const { onSuccess, onError } = props;
  const workspaceId = getWorkspaceId(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetch, response] = useLazyGetChannelDetailsQuery();
  const [fetchCustomer, customerResponse] = useLazyGetCustomerListSearchQuery();
  const allChannels = getAllChannelsAndThreads(store.getState());
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const [isLoading, setIsLoading] = useState(false);
  const [channelId, setChannelId] = useState('');

  const getChannelDetails = (channelId: string, isSubChannel?: boolean) => {
    setChannelId(channelId);
    try {
      setIsLoading(true);
      // Add timestamp before dispatch
      const startTime = performance.now();
      dispatch(updateCurrentChannel(channelId));

      // Subscribe to store changes to detect when update completes
      const unsubscribe = store.subscribe(() => {
        const currentChannelInStore =
          store.getState().commsData.currentChannelId; // adjust path based on your store structure
        if (currentChannelInStore === channelId) {
          const endTime = performance.now();
          // console.log(
          //   `Store update took ${endTime - startTime}ms`,
          //   'onPress',
          //   'onPress',
          //   'onPress',
          //   startTime,
          //   endTime
          // );
          unsubscribe();
        }
      });
      dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));
      updateLastVisitTimetoken(pubnub, channelId);
      channelId &&
        fetch({
          channelId,
          workspaceId,
          sellerWorkspaceId,
        })
          .unwrap()
          .then((data) => {
            if (data?.customerId) {
              fetchCustomer({
                workspaceId,
                inviteId: [data?.customerId],
              });
            }
            onSuccess && onSuccess(data);
          })
          .catch((error) => {
            onError && onError();
          });
    } catch (error) {
      onError && onError();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (customerResponse?.isSuccess && customerResponse?.data) {
      const customer = customerResponse?.data?.customers?.[0];
      const isLockedCustomer = customer?.isActive === 0;
      const currentChannel = allChannels?.[channelId];

      if (currentChannel?.customerId === customer?.id) {
        dispatch(
          upsertChannel({
            [channelId]: {
              isLockedCustomer,
              customerInfo: customer,
            },
          })
        );
      }
    }
    dispatch(
      upsertChannel({
        [channelId]: {
          customerIsLoading: customerResponse?.isLoading,
        },
      })
    );
  }, [channelId, customerResponse]);

  return {
    getChannelDetails,
    channelDetails: response.data,
    channelDetailsIsLoading:
      response?.isLoading || response?.isFetching || isLoading,
  };
};

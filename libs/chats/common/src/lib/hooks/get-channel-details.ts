import {
  ChannelDetails,
  dispatch,
  getAllChannelsAndThreads,
  getCurrentChannelId,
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

interface GetChannelDetailsProps {
  onSuccess?: (data?: ChannelDetails) => void;
  onError?: () => void;
}

export const useGetChannelDetails = (props: GetChannelDetailsProps) => {
  const pubnub = usePubNub();
  const { onSuccess, onError } = props;
  const workspaceId = getWorkspaceId(store.getState());
  const [fetch, response] = useLazyGetChannelDetailsQuery();
  const [fetchCustomer, customerResponse] = useLazyGetCustomerListSearchQuery();
  const allChannels = getAllChannelsAndThreads(store.getState());
  const currentChannelId = useAppSelector(getCurrentChannelId);

  const [isLoading, setIsLoading] = useState(false);
  const [channelId, setChannelId] = useState('');

  const getChannelDetails = (channelId: string, isSubChannel?: boolean) => {
    setChannelId(channelId);
    const sellerWorkspaceId =
      allChannels?.[channelId]?.sellerWorkspaceId || workspaceId;
    try {
      setIsLoading(true);
      if (!isSubChannel) {
        dispatch(updateCurrentChannel(channelId));
      }
      dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));
      if (currentChannelId !== channelId)
        updateLastVisitTimetoken(pubnub, currentChannelId);
      updateLastVisitTimetoken(pubnub, channelId);


      fetch({
        channelId,
        workspaceId,
        sellerWorkspaceId,
      })
        .unwrap()
        .then((data) => {
          console.log('i am fetching channel details 1', data);

          if (data?.customerId) {
            console.log('i am fetching channel details 2', channelId);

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

  const getChannelDetailsByCustomer = (
    customerId: string,
    channelType: string
  ) => {
    try {
      setIsLoading(true);
      fetch({
        customerId,
        workspaceId,
        sellerWorkspaceId: workspaceId,
        channelType,
      })
        .unwrap()
        .then((data) => {
          dispatch(updateCurrentChannel(data?.id));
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
    console.log('customerResponse veryyyyyy', customerResponse);
    if (customerResponse?.isSuccess && customerResponse?.data) {
      const customer = customerResponse?.data?.customers?.[0];
      const isLockedCustomer = customer?.isActive === 0;
      const currentChannel = allChannels?.[channelId];

      // if (currentChannel?.customerId === customer?.id) {
      dispatch(
        upsertChannel({
          [channelId]: {
            isLockedCustomer,
            customerInfo: customer,
          },
        })
      );
      // }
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
    getChannelDetailsByCustomer,
    channelDetails: response.data,
    channelDetailsIsLoading:
      response?.isLoading || response?.isFetching || isLoading,
  };
};

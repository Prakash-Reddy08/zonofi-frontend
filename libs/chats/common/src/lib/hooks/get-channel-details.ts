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
import { useEffect, useState } from 'react';
import { useUpdateLastVisitedTime } from './update-last-visited-time';
import { ChannelCustomType } from '../types';

interface GetChannelDetailsProps {
  onSuccess?: (data?: ChannelDetails) => void;
  onError?: () => void;
}

export const useGetChannelDetails = (props: GetChannelDetailsProps) => {
  const { onSuccess, onError } = props;
  const workspaceId = getWorkspaceId(store.getState());
  const [fetch, response] = useLazyGetChannelDetailsQuery();
  const [fetchCustomer, customerResponse] = useLazyGetCustomerListSearchQuery();
  const { updateLastVisit } = useUpdateLastVisitedTime();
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

      fetch({
        channelId,
        workspaceId,
        sellerWorkspaceId,
      })
        .unwrap()
        .then((data) => {
          const isCustomerThread =
            data.type === ChannelCustomType.CustomerThread;
          if (currentChannelId !== channelId)
            updateLastVisit({ channelId: currentChannelId, isCustomerThread });
          updateLastVisit({ channelId, isCustomerThread });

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
    if (customerResponse?.isSuccess && customerResponse?.data) {
      const customer = customerResponse?.data?.customers?.[0];
      const isLockedCustomer = customer?.isActive === 0;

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

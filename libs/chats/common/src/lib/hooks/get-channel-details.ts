import {
  ChannelDetails,
  ChannelTypeEnum,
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
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useUpdateLastVisitedTime } from './update-last-visited-time';

interface GetChannelDetailsProps {
  onSuccess?: (data?: ChannelDetails) => void;
  onError?: () => void;
}

export const useGetChannelDetails = (props: GetChannelDetailsProps) => {
  const { onSuccess, onError } = props;
  const workspaceId = getWorkspaceId(store.getState());
  const [fetch, response] = useLazyGetChannelDetailsQuery();
  const [fetchCustomer, customerResponse] = useLazySearchCustomerQuery();
  const allChannels = getAllChannelsAndThreads(store.getState());
  const currentChannelId = useAppSelector(getCurrentChannelId);
  const { updateLastVisit } = useUpdateLastVisitedTime();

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
            data.type === 'C' || data.type === ChannelTypeEnum.CUSTOMERTHREAD;
          if (currentChannelId !== channelId)
            updateLastVisit({ channelId: currentChannelId, isCustomerThread });
          updateLastVisit({ channelId, isCustomerThread });

          if (data?.customerId) {
            fetchCustomer({
              workspaceId,
              inviteId: data?.customerId,
              includeInactive: true,
              includeCFA: false,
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
      const customer = customerResponse?.data;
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

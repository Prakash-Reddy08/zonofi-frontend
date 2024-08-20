import {
  ChannelDetails,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  updateCurrentChannel,
  updateUnreadMessageCount,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import { updateLastVisitTimetoken } from '../functions';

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

  const getChannelDetails = (channelId: string) => {
    try {
      dispatch(updateCurrentChannel(channelId));
      dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));
      updateLastVisitTimetoken(pubnub, channelId);
      fetch({
        channelId: channelId,
        workspaceId: workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      })
        .unwrap()
        .then((data) => {
          onSuccess && onSuccess(data);
        })
        .catch((error) => {
          onError && onError();
        });
    } catch (error) {
      onError && onError();
    }
  };

  return {
    getChannelDetails,
    channelDetails: response.data,
    channelDetailsIsLoading: response?.isLoading || response?.isFetching,
  };
};

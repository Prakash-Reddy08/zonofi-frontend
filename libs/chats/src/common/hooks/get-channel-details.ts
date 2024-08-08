import {
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  updateCurrentChannel,
  updateUnreadMessageCount,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';

interface GetChannelDetailsProps {
  onSuccess: () => void;
  onError?: () => void;
}

export const useGetChannelDetails = (props: GetChannelDetailsProps) => {
  const { onSuccess, onError } = props;
  const workspaceId = getWorkspaceId(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetch, response] = useLazyGetChannelDetailsQuery();

  const getChannelDetails = (channelId: string) => {
    try {
      dispatch(updateCurrentChannel(channelId));
      dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));
      fetch({
        channelId: channelId,
        workspaceId: workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      })
        .unwrap()
        .then((data) => {
          onSuccess();
        })
        .catch((error) => {
          onError && onError();
        });
    } catch (error) {
      onError && onError();
    }
  };

  return { getChannelDetails, channelDetails: response.data };
};

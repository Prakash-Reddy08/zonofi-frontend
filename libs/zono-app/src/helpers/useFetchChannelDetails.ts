import { isEmpty } from 'lodash';
import {
  dispatch,
  updateCurrentChannel,
  updateUnreadMessageCount,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';

export const useFetchChannelDetails = () => {
  const [getChannelDetails, getChannelDetailsResponse] =
    useLazyGetChannelDetailsQuery();

  const fetchChannelDetails = async (
    channelId: string,
    workspaceId: string,
    sellerWorkspaceId: string,
    navigationFunction?: () => void,
    onErrorFunction?: () => void
  ) => {
    try {
      dispatch(updateCurrentChannel(channelId));
      dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));
      getChannelDetails({
        channelId: channelId,
        workspaceId: workspaceId,
        sellerWorkspaceId: sellerWorkspaceId,
      })
        .unwrap()
        .then((data) => {
          console.log('data 12 ', data);
          if (!isEmpty(data)) {
            navigationFunction();
          }
        })
        .catch((error) => {
          console.log('error1 => ', error);
          onErrorFunction();
        });
    } catch (error) {
      console.log('error2 => ', error);
      onErrorFunction();
    }
  };

  return {
    fetchChannelDetails,
    getChannelDetailsResponse,
  };
};

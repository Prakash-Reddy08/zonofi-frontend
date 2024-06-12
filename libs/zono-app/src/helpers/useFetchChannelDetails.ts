import { isEmpty } from 'lodash';
import { useState } from 'react';
import {
  dispatch,
  updateCurrentChannel,
  updateUnreadMessageCount,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';

export const useFetchChannelDetails = () => {
  const [loading, setLoading] = useState(false);
  const [getChannelDetails, getChannelDetailsResponse] =
    useLazyGetChannelDetailsQuery();

  const fetchChannelDetails = async (
    channelId: string,
    workspaceId: string,
    sellerWorkspaceId: string,
    navigationFunction: () => void
  ) => {
    setLoading(true);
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
          if (!isEmpty(data)) {
            navigationFunction();
          }
        });
    } catch (error) {
      console.error('Error fetching channel details:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    getChannelDetailsResponse,
    fetchChannelDetails,
  };
};

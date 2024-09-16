import { useGetChannelDetails } from '@zonofi/chats-common';
import {
    getAllChannelsAndThreads,
    getWorkspaceId,
    store,
    useAppSelector,
    useUpdateThreadStateMutation
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

export const useGetIssueThread = ({
  channelId,
}: {
  channelId: string;
}) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const currentChannelInfo = getAllChannelsAndThreads(store.getState())[
    channelId
  ];

  const [updateThreadAPI, updateThreadAPIResponse] =
    useUpdateThreadStateMutation();

  const { getChannelDetails, channelDetails, channelDetailsIsLoading } =
    useGetChannelDetails({});

  const onUpdateThread = () => {
    updateThreadAPI({
      sellerWorkspaceId,
      channelId: channelId || '',
      isActive: !currentChannelInfo?.isActive,
      noChannelUpdate: true,
    });
  };

  useEffect(() => {
    if (channelId) {
      getChannelDetails(channelId, true);
    }
  }, [channelId]);

  return {
    channelId,
    channelDetails,
    channelDetailsIsLoading,
    onUpdateThread,
    currentChannelInfo,
    updateThreadAPIResponse,
  };
};

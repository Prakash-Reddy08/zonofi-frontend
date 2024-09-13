import { useGetChannelDetails } from '@zonofi/chats-common';
import { getChatActionDrawer, useAppSelector } from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

export const useChatActionViewIssueThread = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const channelId = actionDrawer?.channelId;

  const { getChannelDetails, channelDetails, channelDetailsIsLoading } =
    useGetChannelDetails({});

  useEffect(() => {
    if (channelId) {
      getChannelDetails(channelId, true);
    }
  }, [channelId]);

  return {
    channelId,
    channelDetails,
    channelDetailsIsLoading,
  };
};

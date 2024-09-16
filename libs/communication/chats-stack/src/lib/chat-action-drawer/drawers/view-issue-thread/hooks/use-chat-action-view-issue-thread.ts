import { useGetChannelDetails } from '@zonofi/chats-common';
import {
  ChannelTypeEnum,
  dispatch,
  getAllChannelsAndThreads,
  getChatActionDrawer,
  getWorkspaceId,
  store,
  updateCurrentChannel,
  updateThreadTabNavigationValue,
  useAppSelector,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const useChatActionViewIssueThread = () => {
  const navigate = useNavigate();
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const channelId = actionDrawer?.channelId || '';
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

  const navigateToIssueThread = (threadId: string) => {
    dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD));
    dispatch(updateCurrentChannel(threadId));
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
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
    navigateToIssueThread,
    updateThreadAPIResponse,
  };
};

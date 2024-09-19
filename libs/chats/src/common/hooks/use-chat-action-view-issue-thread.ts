import { useGetChannelDetails } from '@zonofi/chats-common';
import {
  ChannelTypeEnum,
  dispatch,
  getChatActionDrawer,
  getWorkspaceId,
  updateCurrentChannel,
  updateThreadTabNavigationValue,
  useAppSelector,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo } from 'react';

interface Params {
  onSuccess: () => any;
  channelId?: string;
}
export const useChatActionViewIssueThread = ({
  onSuccess,
  channelId,
}: Params) => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const subChannelId = channelId || actionDrawer?.channelId || '';
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [updateThreadAPI, updateThreadAPIResponse] =
    useUpdateThreadStateMutation();

  const { getChannelDetails, channelDetails, channelDetailsIsLoading } =
    useGetChannelDetails({});

  const onUpdateThread = () => {
    updateThreadAPI({
      sellerWorkspaceId,
      channelId: subChannelId || '',
      isActive: !isThreadActive,
      noChannelUpdate: true,
    });
  };

  const navigateToIssueThread = (threadId: string) => {
    dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD));
    dispatch(updateCurrentChannel(threadId));
    onSuccess();
  };

  const isThreadActive = useMemo(() => {
    if (updateThreadAPIResponse?.isSuccess) {
      return updateThreadAPIResponse?.data?.isActive;
    }
    return channelDetails?.isActive || false;
  }, [updateThreadAPIResponse, channelDetails]);

  useEffect(() => {
    if (subChannelId) {
      getChannelDetails(subChannelId, true);
    }
  }, [subChannelId]);

  return {
    subChannelId,
    channelDetails,
    channelDetailsIsLoading,
    onUpdateThread,
    navigateToIssueThread,
    updateThreadAPIResponse,
    isThreadActive,
  };
};

import {
  ChannelTypeEnum,
  IssueStatus,
  dispatch,
  getChannelById,
  getChatActionDrawer,
  getWorkspaceId,
  store,
  updateCurrentChannel,
  updateThreadTabNavigationValue,
  useAppSelector,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo } from 'react';
import { useGetChannelDetails } from './get-channel-details';

interface Params {
  onSuccess: () => any;
  channelId?: string;
}
export const useChatActionViewIssueThread = ({
  onSuccess,
  channelId,
}: Params) => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const subChannelId = useMemo(
    () => channelId || actionDrawer?.channelId || '',
    [channelId, actionDrawer?.channelId],
  );
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const channelDetails = getChannelById(subChannelId)(store.getState());

  const [updateThreadAPI, updateThreadAPIResponse] =
    useUpdateThreadStateMutation();

  const { getChannelDetails, channelDetailsIsLoading } = useGetChannelDetails(
    {},
  );
  const onUpdateThread = useCallback(() => {
    updateThreadAPI({
      sellerWorkspaceId,
      channelId: subChannelId || '',
      issueStatus:
        channelDetails?.issueStatus === IssueStatus.CLOSED
          ? IssueStatus.OPEN
          : IssueStatus.CLOSED,
      noChannelUpdate: true,
      isActive: channelDetails?.issueStatus !== IssueStatus.CLOSED,
    });
  }, [
    sellerWorkspaceId,
    channelDetails?.issueStatus,
    subChannelId,
    updateThreadAPI,
  ]);

  const navigateToIssueThread = (threadId: string) => {
    dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD));
    dispatch(updateCurrentChannel(threadId));
    onSuccess();
  };

  const isThreadActive = useMemo(() => {
    if (updateThreadAPIResponse?.isSuccess) {
      return updateThreadAPIResponse?.data?.issueStatus !== IssueStatus.CLOSED;
    }
    return channelDetails?.issueStatus !== IssueStatus.CLOSED;
  }, [updateThreadAPIResponse, channelDetails]);

  const threadStatus = useMemo(() => {
    if (updateThreadAPIResponse?.isSuccess) {
      return updateThreadAPIResponse.data?.issueStatus;
    }
    return channelDetails?.issueStatus;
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
    threadStatus,
  };
};

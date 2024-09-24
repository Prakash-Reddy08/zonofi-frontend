import {
  ChannelTypeEnum,
  IssueStatus,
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
import { useEffect, useMemo } from 'react';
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
  const subChannelId = channelId || actionDrawer?.channelId || '';
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const channelDetailsInfo = useAppSelector(getAllChannelsAndThreads)[
    subChannelId
  ];
  const [updateThreadAPI, updateThreadAPIResponse] =
    useUpdateThreadStateMutation();

  const { getChannelDetails, channelDetails, channelDetailsIsLoading } =
    useGetChannelDetails({});
  const onUpdateThread = () => {
    updateThreadAPI({
      sellerWorkspaceId,
      channelId: subChannelId || '',
      issueStatus:
        channelDetailsInfo?.issueStatus === IssueStatus.CLOSED
          ? IssueStatus.OPEN
          : IssueStatus.CLOSED,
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

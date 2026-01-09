import {
  ChannelDetails,
  ChannelTypeEnum,
  getWorkspaceId,
  ThreadListChannel,
  useAppSelector,
  useGetThreadsListMutation,
  ThreadsFilterRequest,
} from '@zonofi/seller-rtk-store';
import { useCallback } from 'react';
import {
  convertConversationTagsToThreadTagList,
  getCustomerTagList,
} from '../functions';

export type FiltersPayload = Omit<ThreadsFilterRequest, 'channelType'>;

interface RequestThreadsList {
  channelType: string | string[];
  filters?: FiltersPayload;
  nextPageToken: string | undefined;
}

const PAGE_SIZE = 100;

export const useGetThreadsListFromApi = () => {
  const [getThreads, threadsResponse] = useGetThreadsListMutation();
  const workspaceId = useAppSelector(getWorkspaceId);

  const fetchThreadsData = useCallback(
    async ({
      channelType,
      filters = {},
      nextPageToken,
    }: RequestThreadsList): Promise<{
      data: ThreadListChannel[];
      nextPage: string | undefined;
    } | null> => {
      if (nextPageToken === 'stop') return null;
      const response = await getThreads({
        sellerWorkspaceId: workspaceId,
        workspaceId,
        body: {
          filter: { channelType, ...filters },
          searchAfterTimestamp: nextPageToken
            ? !isNaN(Number(nextPageToken))
              ? Number(nextPageToken)
              : -9223372036854776000
            : null,
          lastChannelId: isNaN(Number(nextPageToken))
            ? nextPageToken
            : undefined,
          pageSize: PAGE_SIZE,
        },
      }).unwrap();
      if (!response || !response.channels?.length) return null;
      const lastChannel = response.channels?.slice(-1)?.[0];
      const nextPage =
        response.channels?.length < PAGE_SIZE
          ? 'stop'
          : lastChannel?.latestMessageTimeToken || lastChannel?.id;
      return {
        data: response.channels,
        nextPage,
      };
    },
    [workspaceId]
  );

  const processThreadData = useCallback(
    (item: ThreadListChannel): Partial<ChannelDetails> => {
      const {
        id,
        name,
        customer,
        latestMessage,
        latestMessageTimeToken,
        visitedAt,
        tags = [],
        optedOut,
        channelSubType,
        channelType,
        conversationTags,
      } = item;
      const result: Partial<ChannelDetails> = {
        id: id,
        channelName: name,
        type: ChannelTypeEnum.CUSTOMERTHREAD,
        channelSubType: channelSubType,
        channelType: channelType,
        lastVisitedTimeToken: visitedAt,
        latestMessage,
        latestMessageTimeToken,
        isLockedCustomer: customer?.isActive === 0,
        customerId: customer?.id,
        customerCode: customer?.distributorCode,
        customerName: customer?.name,
        sellerWorkspaceId: workspaceId,
        threadTags: getCustomerTagList(tags),
        optedOut,
        conversationTags: convertConversationTagsToThreadTagList(
          conversationTags || []
        ),
      };
      return result;
    },
    [workspaceId]
  );

  return {
    fetchThreadsData,
    processThreadData,
    isLoadingThreads:
      threadsResponse.isUninitialized || threadsResponse.isLoading,
  };
};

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
import { getCustomerTagList } from '../functions';

export type FiltersPayload = Omit<ThreadsFilterRequest, 'channelType'>;

interface RequestThreadsList {
  channelType: string;
  filters?: FiltersPayload;
  nextPageToken: string | undefined;
}

export const useGetThreadsListFromApi = () => {
  const [getThreads, response] = useGetThreadsListMutation();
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
          pageSize: 100,
        },
      }).unwrap();
      if (!response || !response.channels?.length) return null;
      const lastChannel = response.channels?.slice(-1)?.[0];
      return {
        data: response.channels,
        nextPage: lastChannel?.latestMessageTimeToken || lastChannel?.id,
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
      } = item;
      const result: Partial<ChannelDetails> = {
        id: id,
        channelName: name,
        type: ChannelTypeEnum.CUSTOMERTHREAD,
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
      };
      return result;
    },
    [workspaceId]
  );

  return {
    fetchThreadsData,
    processThreadData,
    isLoadingThreads: response.isUninitialized || response.isLoading,
  };
};

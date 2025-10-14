import {
  ConversationData,
  ConversationStatusGroup,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetConversationsQuery,
  useLazyGetConversationStatusesQuery,
} from '@zonofi/zono-money-store';
import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  useCustomDateRange,
  useTokenizedPaginatedList,
  useUrlDateRange,
} from '../../hooks';
import { ChipDataItem, ChipFilterSection } from '../../types';
import moment from 'moment';
import { getTextFromRange } from '../../helper';
import { isUndefined } from 'lodash';

export const StatusClassMap: Record<string, string> = {
  [ConversationStatusGroup.OPEN]: 'open',
  [ConversationStatusGroup.INPROGRESS]: 'in-progress',
  [ConversationStatusGroup.CLOSED]: 'closed',
};

const CONVERSATION_FILTERS: ChipDataItem[] = [
  { id: '', value: 'All', selected: true },
  { id: 'assigned', value: 'Assigned To Me', selected: false },
  { id: ConversationStatusGroup.OPEN, value: 'Open', selected: false },
  {
    id: ConversationStatusGroup.INPROGRESS,
    value: 'In Progress',
    selected: false,
  },
  { id: ConversationStatusGroup.CLOSED, value: 'Closed', selected: false },
];

export const useGetConversationList = () => {
  const [fetchConversations, conversationsResponse] =
    useLazyGetConversationsQuery();
  const [fetchStatuses] = useLazyGetConversationStatusesQuery();
  const workspaceId = useAppSelector(getSellerWorkspaceId);
  const [appliedStatus, setAppliedStatus] = useState<string>('');
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [conversations, setConversations] = useState<ConversationData[]>([]);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState(false);

  const startKey = useMemo(() => {
    if (
      conversationsResponse.data?.pagination?.nextCursor &&
      conversationsResponse.data?.pagination?.nextCursor?.startKey
    ) {
      return conversationsResponse.data?.pagination?.nextCursor?.startKey;
    }
    return undefined;
  }, [conversationsResponse.data]);

  console.log('startkey:', startKey);

  const getConversations = useCallback(
    ({ pageSize, nextToken }: { nextToken?: string; pageSize: number }) => {
      console.log('nextToken : ', nextToken);
      fetchConversations({
        sellerWorkspaceId: workspaceId,
        limit: pageSize,
        lastMessageAt: nextToken,
        ...(nextToken && !isUndefined(startKey) ? { startKey } : {}),
        startDate: moment(appliedDateRange?.startDate, 'DD-MM-YYYY')
          .startOf('day')
          .toISOString(),
        endDate: moment(appliedDateRange?.endDate, 'DD-MM-YYYY')
          .add(1, 'days')
          .startOf('day')
          .toISOString(),
        ...(appliedStatus === ''
          ? ''
          : appliedStatus === 'assigned'
          ? { assignedToMe: true }
          : { category: appliedStatus }),
      });
    },
    [appliedDateRange, appliedStatus, startKey]
  );

  useEffect(() => {
    setConversations(conversationsResponse.data?.data ?? []);
  }, [conversationsResponse.data]);

  useEffect(() => {
    fetchStatuses({ sellerWorkspaceId: workspaceId });
  }, []);

  const {
    data: conversationsData,
    lastItemRef,
    isPageLoading,
    nextToken,
    onScroll,
    isEndOfList,
  } = useTokenizedPaginatedList<ConversationData>({
    fetchDataApiCall: getConversations,
    apiResponseData: conversations,
    isLoading: conversationsResponse.isLoading,
    uniqueKey: 'conversationId',
    dependencies: [
      appliedStatus,
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
    ],
    isError: conversationsResponse.isError,
    nextToken: conversationsResponse.data?.pagination?.nextCursor
      ? conversationsResponse.data?.pagination?.nextCursor?.lastMessageAt
      : 'stop',
  });

  const updateConversations = (data: ConversationData) => {
    const updated = conversations.map((item) =>
      item.conversationId === data.conversationId ? data : item
    );
    setConversations(updated);
  };

  const chipFilters: ChipFilterSection[] = useMemo(
    () => [
      {
        items: [
          { id: '', value: getTextFromRange(appliedDateRange), selected: true },
        ],
        onItemPress: () => {},
      },
      {
        items: CONVERSATION_FILTERS.map((x) => ({
          ...x,
          selected: appliedStatus === x.id,
        })),
        onItemPress: ({ id }: { id: string }) => setAppliedStatus(id),
      },
    ],
    [appliedStatus, appliedDateRange]
  );

  return {
    conversationsData,
    onScroll,
    lastItemRef,
    isPageLoading,
    isLoading:
      nextToken === undefined &&
      (conversationsResponse.isUninitialized ||
        conversationsResponse.isFetching ||
        conversationsResponse.isLoading),
    updateConversations,
    chips: chipFilters,
    appliedDateRange,
    applyNewDateRange,
    filterPage,
    setFilterPage,
    showFilter,
    setShowFilter,
    isEndOfList,
  };
};

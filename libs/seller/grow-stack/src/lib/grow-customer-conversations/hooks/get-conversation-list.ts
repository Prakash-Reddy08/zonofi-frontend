import {
  ConversationData,
  ConversationStatusGroup,
  dispatch,
  getWorkspaceId,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetConversationsQuery,
  useLazyGetConversationStatusesQuery,
  getConversationStatusMap,
  ScreenNameEnums,
  getEpochRangeWithScreen,
  EpochScreenType,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  useCustomDateRange,
  useTokenizedPaginatedList,
  useUrlDateRange,
} from '.';
import { ChipDataItem, ChipFilterSection } from '../types';
import _ from 'lodash';
import { useUserViewPreferenceUtils } from '@zonofi/seller-utilities';
import moment from 'moment';
import { ALL_ROUTES } from '@zonofi/shared';
// import moment from 'moment';
// import { getTextFromRange } from '../helpers';

export const StatusClassMap: Record<string, string> = {
  [ConversationStatusGroup.OPEN]: 'open',
  [ConversationStatusGroup.INPROGRESS]: 'in-progress',
  [ConversationStatusGroup.CLOSED]: 'closed',
};

const CONVERSATION_FILTERS: ChipDataItem[] = [
  { id: '', value: 'All', selected: true },
  { id: 'assigned', value: 'Assigned', selected: false },
  { id: ConversationStatusGroup.OPEN, value: 'Open', selected: false },
  {
    id: ConversationStatusGroup.INPROGRESS,
    value: 'In Progress',
    selected: false,
  },
];

export interface AppliedCustomerFilters {
  status: string;
  tagIds: string[];
  teamMemberIds: string[];
  searchKey: string;
  groupById?: string;
}

interface GetConversationListProps {
  isListView?: boolean;
  appliedFilters?: AppliedCustomerFilters;
}

export const useGetConversationList = (props: GetConversationListProps) => {
  const { isListView, appliedFilters } = props;
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const [openCalender, setOpenCalender] = useState(false);
  const statusMap = useAppSelector(getConversationStatusMap);

  const navigate = useNavigate();

  const goToDetails = (customerId: string) => {
    navigate(
      `${ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.path}?id=${customerId}`
    );
  };

  const {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    pageNo,
  } = useUserViewPreferenceUtils(ScreenNameEnums.GROW_CONVERSATION_LIST);

  const dateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CAMPAIGN_LIST)
  );
  const { pageSize, dateRange } = useMemo(() => {
    const { pageNo, pageSize, dateRange } = userViewPreference;
    return {
      pageNo: pageNo || 1,
      pageSize: pageSize || 10,
      dateRange: {
        startDate: dateRange?.startDate
          ? new Date(dateRange?.startDate)
          : dateSelectionRange?.startDate,
        endDate: dateRange?.endDate
          ? new Date(dateRange?.endDate)
          : dateSelectionRange?.endDate,
      },
    };
  }, [userViewPreference, dateSelectionRange]);

  const [fetchConversations, conversationsResponse] =
    useLazyGetConversationsQuery();
  const [fetchClosedConversations, closedConversationsResponse] =
    useLazyGetConversationsQuery();

  const [fetchStatuses] = useLazyGetConversationStatusesQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [appliedStatus, setAppliedStatus] = useState<string>('');
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [conversations, setConversations] = useState<ConversationData[]>([]);
  const [closedConversations, setClosedConversations] = useState<
    ConversationData[]
  >([]);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState(false);

  console.log('appliedFilters', appliedFilters);

  const getStatus = (status: string) => {
    switch (status) {
      case 'all':
        return '';
      case 'open':
        return 'Open';
      case 'assigned':
        return 'Assigned';
      case 'in_progress':
        return 'InProgress';
      default:
        return status;
    }
  };

  const getConversations = useCallback(
    ({ pageSize, nextToken }: { nextToken?: string; pageSize: number }) => {
      fetchConversations({
        sellerWorkspaceId: workspaceId,
        limit: pageSize,
        lastMessageAt: nextToken,
        ...(customerId
          ? {}
          : {
              startDate: moment(dateRange?.startDate, 'DD-MM-YYYY')
                .startOf('day')
                .toISOString(),
              endDate: moment(dateRange?.endDate, 'DD-MM-YYYY')
                .add(1, 'days')
                .startOf('day')
                .toISOString(),
            }),
        ...(appliedFilters && !_.isEmpty(appliedFilters.tagIds)
          ? { tag: appliedFilters.tagIds }
          : {}),
        ...(appliedStatus === ''
          ? ''
          : appliedStatus === 'assigned'
          ? { assignedToMe: true }
          : { category: appliedStatus }),
        ...(appliedFilters &&
        !_.isEmpty(getStatus(appliedFilters?.status)) &&
        getStatus(appliedFilters?.status) !== 'closed'
          ? { status: getStatus(appliedFilters?.status) }
          : appliedFilters && getStatus(appliedFilters?.status) === 'closed'
          ? { category: 'Close' }
          : {}),
        ...(customerId ? { customerId } : {}),
      });
    },
    [
      appliedStatus,
      appliedFilters,
      appliedDateRange,
      customerId,
      isListView,
      dateRange,
    ]
  );

  const getClosedConversations = useCallback(
    ({ pageSize, nextToken }: { nextToken?: string; pageSize: number }) => {
      fetchClosedConversations({
        sellerWorkspaceId: workspaceId,
        limit: pageSize,
        lastMessageAt: nextToken,
        // startDate: moment(appliedDateRange?.startDate, 'DD-MM-YYYY')
        //   .startOf('day')
        //   .toISOString(),
        // endDate: moment(appliedDateRange?.endDate, 'DD-MM-YYYY')
        //   .add(1, 'days')
        //   .startOf('day')
        //   .toISOString(),

        category: 'Close',
        ...(customerId ? { customerId } : {}),
      });
    },
    [appliedDateRange, customerId]
  );

  useEffect(() => {
    setConversations(conversationsResponse.data?.data ?? []);
    setClosedConversations(closedConversationsResponse.data?.data ?? []);
  }, [conversationsResponse.data, closedConversationsResponse.data]);

  useEffect(() => {
    fetchStatuses({ sellerWorkspaceId: workspaceId });
  }, []);

  const {
    data: conversationsData,
    lastItemRef,
    isPageLoading,
    loadMoreData,
    nextToken,
    currentToken,
    hasMoreData,
  } = useTokenizedPaginatedList<ConversationData>({
    fetchDataApiCall: getConversations,
    apiResponseData: conversations,
    isLoading: conversationsResponse.isLoading,
    uniqueKey: 'conversationId',
    dependencies: [
      appliedStatus,
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
      appliedFilters,
      dateRange,
    ],
    isError: conversationsResponse.isError,
    nextToken: conversationsResponse.data?.pagination?.nextCursor
      ? conversationsResponse.data?.pagination?.nextCursor?.lastMessageAt
      : 'stop',
  });

  const {
    data: closedConversationsData,
    lastItemRef: lastItemRefClosed,
    isPageLoading: isPageLoadingClosed,
    loadMoreData: loadMoreDataClosed,
    nextToken: nextTokenClosed,
    currentToken: currentTokenClosed,
    hasMoreData: hasMoreDataClosed,
  } = useTokenizedPaginatedList<ConversationData>({
    fetchDataApiCall: getClosedConversations,
    apiResponseData: closedConversations,
    isLoading: closedConversationsResponse.isLoading,
    uniqueKey: 'conversationId',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
    ],
    isError: closedConversationsResponse.isError,
    nextToken: closedConversationsResponse.data?.pagination?.nextCursor
      ? closedConversationsResponse.data?.pagination?.nextCursor?.lastMessageAt
      : 'stop',
  });

  const updateConversations = (data: ConversationData) => {
    console.log('called updateConversations');
    dispatch(updateCurrentConversation(data));

    const updated = conversations.map((item) =>
      item.conversationId === data.conversationId ? data : item
    );
    setConversations(updated);

    const updatedClosed = closedConversations.map((item) =>
      item.conversationId === data.conversationId ? data : item
    );
    setClosedConversations(updatedClosed);
  };

  const chipFilters: ChipFilterSection[] = useMemo(
    () => [
      {
        items: CONVERSATION_FILTERS.map((x) => ({
          ...x,
          selected: appliedStatus === x.id,
        })),
        onItemPress: ({ id }: { id: string }) => setAppliedStatus(id),
      },
    ],
    [appliedStatus]
  );
  console.log('appliedStatus', appliedStatus);
  console.log(
    'currentToken, nextToken',
    { currentToken, nextToken },
    ' currentTokenClosed, nextTokenClosed',
    { currentTokenClosed, nextTokenClosed }
  );

  return {
    conversationsData,
    closedConversationsData,
    lastItemRef,
    lastItemRefClosed,
    isPageLoading,
    isPageLoadingClosed,
    isLoading:
      conversationsResponse.isUninitialized ||
      conversationsResponse.isFetching ||
      conversationsResponse.isLoading,
    isLoadingClosed:
      closedConversationsResponse.isUninitialized ||
      closedConversationsResponse.isFetching ||
      closedConversationsResponse.isLoading,
    updateConversations,
    chips: chipFilters,
    appliedDateRange,
    applyNewDateRange,
    filterPage,
    setFilterPage,
    showFilter,
    setShowFilter,
    loadMoreData,
    statusMap,
    hasMoreData:
      conversationsResponse?.data?.pagination?.nextCursor?.lastMessageAt !==
        currentToken && (conversationsResponse?.data?.data || [])?.length >= 20,
    loadMoreDataClosed,
    hasMoreDataClosed:
      closedConversationsResponse?.data?.pagination?.nextCursor
        ?.lastMessageAt !== currentTokenClosed &&
      (closedConversationsResponse?.data?.data || [])?.length >= 20,
    openCalender,
    setOpenCalender,
    updatePreferences,
    dateRange,
    goToDetails,
  };
};

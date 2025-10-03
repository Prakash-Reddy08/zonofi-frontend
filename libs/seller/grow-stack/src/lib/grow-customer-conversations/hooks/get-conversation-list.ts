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
  getCurrentConversation,
  ConversationStatusAssigned,
  useLazyGetWhatsappConfigQuery,
  updateWaConfig,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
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
  {
    id: ConversationStatusAssigned.ASSIGNED,
    value: 'Assigned',
    selected: false,
  },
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

  const navigate = useNavigate();
  const location = useLocation();

  const [params] = useSearchParams();
  const lastPath = location?.pathname.split('/').filter(Boolean).pop();
  const customerId = params?.get('id');

  const [fetchStatuses] = useLazyGetConversationStatusesQuery();
  const [fetchConversations, conversationsResponse] =
    useLazyGetConversationsQuery();
  const [fetchClosedConversations, closedConversationsResponse] =
    useLazyGetConversationsQuery();
  const [getWaConfig, getWaConfigResponse] = useLazyGetWhatsappConfigQuery();

  const statusMap = useAppSelector(getConversationStatusMap);
  const workspaceId = useAppSelector(getWorkspaceId);
  const dateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.GROW_CONVERSATION_LIST)
  );
  const currentConversation = useAppSelector(getCurrentConversation);

  const [conversations, setConversations] = useState<ConversationData[]>([]);
  const [openCalender, setOpenCalender] = useState(false);
  const [appliedStatus, setAppliedStatus] = useState<string>('');
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState(false);
  const [closedConversations, setClosedConversations] = useState<
    ConversationData[]
  >([]);
  const [showCustomerConversations, setShowCustomerConversations] =
    useState<boolean>(false);

  const { userViewPreference, updatePreferences } = useUserViewPreferenceUtils(
    ScreenNameEnums.GROW_CONVERSATION_LIST
  );

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();

  const { applyNewDateRange } = useCustomDateRange();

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

  const goToDetails = (customerId: string) => {
    navigate(
      `${ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.method(
        lastPath
      )}?id=${customerId}`
    );
  };

  const onConversationDetailsBackClick = useCallback(() => {
    setShowCustomerConversations(false);
  }, []);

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

  console.log('dateRange', dateRange);

  const getConversations = useCallback(
    ({
      pageSize,
      nextToken,
      startKey,
    }: {
      startKey?: string;
      nextToken?: string;
      pageSize: number;
    }) => {
      fetchConversations({
        sellerWorkspaceId: workspaceId,
        limit: pageSize,
        lastMessageAt: nextToken,
        startKey: startKey,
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
        ...(appliedStatus === '' ? {} : { status: appliedStatus }),
        ...(appliedFilters && !_.isEmpty(appliedFilters.tagIds)
          ? { tags: appliedFilters.tagIds }
          : {}),

        ...(appliedFilters && !_.isEmpty(appliedFilters.teamMemberIds)
          ? { teamMemberIds: appliedFilters.teamMemberIds }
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
    [appliedStatus, appliedFilters, customerId, isListView, dateRange]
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

        status: 'Close',
        ...(customerId ? { customerId } : {}),
      });
    },
    [appliedDateRange, customerId]
  );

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
      dateRange,
      appliedFilters,
      currentConversation,
    ],
    isError: conversationsResponse.isError,
    nextToken: conversationsResponse.data?.pagination?.nextCursor
      ? conversationsResponse.data?.pagination?.nextCursor?.lastMessageAt
      : 'stop',
    startKey: conversationsResponse.data?.pagination?.nextCursor?.startKey,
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
      currentConversation,
    ],
    isError: closedConversationsResponse.isError,
    nextToken: closedConversationsResponse.data?.pagination?.nextCursor
      ? closedConversationsResponse.data?.pagination?.nextCursor?.lastMessageAt
      : 'stop',
  });

  useEffect(() => {
    setConversations(conversationsResponse.data?.data ?? []);
    setClosedConversations(closedConversationsResponse.data?.data ?? []);
  }, [conversationsResponse.data, closedConversationsResponse.data]);

  useEffect(() => {
    fetchStatuses({ sellerWorkspaceId: workspaceId });
  }, []);

  useEffect(() => {
    getWaConfig({ sellerWorkspaceId: workspaceId });
  }, []);

  useEffect(() => {
    if (getWaConfigResponse.isSuccess && getWaConfigResponse.data) {
      dispatch(updateWaConfig(getWaConfigResponse.data));
    }
  }, [getWaConfigResponse]);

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
    showCustomerConversations,
    setShowCustomerConversations,
    onConversationDetailsBackClick,
  };
};

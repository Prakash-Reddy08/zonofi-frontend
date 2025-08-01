import {
  ConversationData,
  ConversationStatusGroup,
  getConversationStatusMap,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetConversationsQuery,
  useLazyGetConversationStatusesQuery,
} from '@zonofi/zono-money-store';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useTokenizedPaginatedList } from '../../hooks';
import {
  ChipDataItem,
  ChipFilterSection,
  ConversationModalState,
  ConvervationModalVariant,
} from '../../types';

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

const modalInitialState: ConversationModalState = {
  conversation: {
    metadata: {
      assignedTo: [],
      tags: [],
    },
    lastMessageAt: '',
    status: '',
    isAssigned: false,
    createdAt: '',
    lastMessage: null,
    conversationId: '',
    workspaceId: '',
    customerId: '',
  },
  open: false,
  variant: 'none',
};

export const useGetConversationList = () => {
  const [fetchConversations, conversationsResponse] =
    useLazyGetConversationsQuery();
  const [fetchStatuses] = useLazyGetConversationStatusesQuery();
  const workspaceId = useAppSelector(getSellerWorkspaceId);
  const statusMap = useAppSelector(getConversationStatusMap);
  const [appliedStatus, setAppliedStatus] = useState<string>('');

  const [conversations, setConversations] = useState<ConversationData[]>([]);

  const [modalState, setModalState] =
    useState<ConversationModalState>(modalInitialState);

  const getConversations = ({
    pageSize,
    nextToken,
  }: {
    nextToken?: string;
    pageSize: number;
  }) => {
    fetchConversations({
      sellerWorkspaceId: workspaceId,
      limit: pageSize,
      lastMessageAt: nextToken,
    });
  };

  useEffect(() => {
    setConversations(conversationsResponse.data?.data ?? []);
  }, [conversationsResponse.data]);

  const onActionPress = ({
    action,
    conversation,
  }: {
    action: ConvervationModalVariant;
    conversation: ConversationData;
  }) => {
    setModalState({
      variant: action,
      open: true,
      conversation,
    });
  };

  useEffect(() => {
    fetchStatuses({ sellerWorkspaceId: workspaceId });
  }, []);

  const findStatusCategory = useCallback(
    (status: string): ConversationStatusGroup => {
      return (Object.entries(statusMap).find(([_, values]) =>
        values.includes(status)
      )?.[0] ?? ConversationStatusGroup.OPEN) as ConversationStatusGroup;
    },
    [statusMap]
  );

  const onCloseModal = () => {
    setModalState(modalInitialState);
  };

  const {
    data: conversationsData,
    lastItemRef,
    isPageLoading,
    nextToken,
    onScroll,
  } = useTokenizedPaginatedList<ConversationData>({
    fetchDataApiCall: getConversations,
    apiResponseData: conversations,
    isLoading: conversationsResponse.isLoading,
    uniqueKey: 'conversationId',
    dependencies: [],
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
        items: CONVERSATION_FILTERS.map((x) => ({
          ...x,
          selected: appliedStatus === x.id,
        })),
        onItemPress: ({ id }: { id: string }) => setAppliedStatus(id),
      },
    ],
    [appliedStatus]
  );

  return {
    conversationsData,
    modalState,
    onCloseModal,
    onScroll,
    lastItemRef,
    isPageLoading,
    isLoading:
      nextToken === undefined &&
      (conversationsResponse.isUninitialized ||
        conversationsResponse.isFetching ||
        conversationsResponse.isLoading),
    updateConversations,
    findStatusCategory,
    onActionPress,
    chips: chipFilters,
  };
};

import {
  ConversationAssignee,
  ConversationData,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetConversationsQuery,
} from '@zonofi/zono-money-store';
import { useState, useEffect } from 'react';
import { useTokenizedPaginatedList } from '../../hooks';

type ConvervationModalVariant = 'none' | 'assign';
interface ConversationModalState {
  variant: ConvervationModalVariant;
  open: boolean;
  customerName: string;
  conversationId: string;
}

const modalInitialState: ConversationModalState = {
  conversationId: '',
  customerName: '',
  open: false,
  variant: 'none',
};

export const useGetConversationList = () => {
  const [fetchConversations, conversationsResponse] =
    useLazyGetConversationsQuery();
  const workspaceId = useAppSelector(getSellerWorkspaceId);
  const [conversations, setConversations] = useState<ConversationData[]>([]);

  const [modalState, setModalState] =
    useState<ConversationModalState>(modalInitialState);
  const [assignedTeamMembers, setAssignedTeamMembers] = useState<
    ConversationAssignee[]
  >([]);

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

  const onAssignTeamMemberPress = ({
    conversationId,
    customerName,
    metadata,
  }: ConversationData) => {
    setModalState({
      variant: 'assign',
      open: true,
      conversationId,
      customerName: customerName ?? '',
    });
    setAssignedTeamMembers(metadata.assignedTo ?? []);
  };

  const onCloseModal = () => {
    setModalState(modalInitialState);
    setAssignedTeamMembers([]);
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

  return {
    conversationsData,
    onAssignTeamMemberPress,
    modalState,
    onCloseModal,
    assignedTeamMembers,
    onScroll,
    lastItemRef,
    isPageLoading,
    isLoading:
      nextToken === undefined &&
      (conversationsResponse.isUninitialized ||
        conversationsResponse.isFetching ||
        conversationsResponse.isLoading),
    updateConversations,
  };
};

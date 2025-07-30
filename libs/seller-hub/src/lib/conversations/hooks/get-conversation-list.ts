import {
  ConversationData,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetConversationsQuery,
} from '@zonofi/zono-money-store';
import { useState, useEffect, useMemo } from 'react';
import { usePaginatedList } from '../../hooks';

export const useGetConversationList = () => {
  const [fetchConversations, conversationsResponse] =
    useLazyGetConversationsQuery();
  const workspaceId = useAppSelector(getSellerWorkspaceId);

  const getConversations = () => {
    fetchConversations({ sellerWorkspaceId: workspaceId });
  };

  const memoizedData = useMemo(
    () => conversationsResponse.data?.data ?? [],
    [conversationsResponse.data]
  );

  const {
    data: conversationsData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
  } = usePaginatedList<ConversationData>({
    fetchDataApiCall: getConversations,
    apiResponseData: memoizedData,
    isLoading: conversationsResponse.isLoading,
    uniqueKey: 'conversationId',
    dependencies: [],
    isError: conversationsResponse.isError,
  });

  return {
    conversationsData,
  };
};

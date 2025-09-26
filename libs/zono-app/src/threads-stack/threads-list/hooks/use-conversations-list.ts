import { useCallback, useEffect, useState } from 'react';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';
import {
  clearMobileAppliedFiltersByScreen,
  ConversationData,
  dispatch,
  getCurrentConversation,
  getMobileAppliedFilterByScreen,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  StartKeyCursor,
  useAppSelector,
  useLazyGetConversationsQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { isUndefined } from 'lodash';

export const useConversationsList = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentConversation = useAppSelector(getCurrentConversation);

  const [fetchConversationsApi, conversationsApiResponse] =
    useLazyGetConversationsQuery();
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CONVERSATIONS)
  );
  const { config, paginate, resetPageNo } = usePagination();

  const [refreshing, setRefreshing] = useState(false);
  const [nextToken, setNextToken] = useState<string | undefined>(undefined);
  const [startKey, setStartKey] = useState<StartKeyCursor | undefined>(
    undefined
  );

  const [conversationsData, setConversationsData] = useState<
    ConversationData[]
  >([]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    conversationsListApiCall();

    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  }, []);

  useEffect(() => {
    resetPageNo();
    setNextToken(undefined);
    setStartKey(undefined);
  }, [appliedFilters, refreshing]);

  const conversationsListApiCall = () => {
    const appliedStatus =
      appliedFilters?.listFilter?.[ListFilterKeys.ConversationStatus]?.[0]?.id;

    fetchConversationsApi({
      sellerWorkspaceId: workspaceId,
      limit: 20,
      lastMessageAt: nextToken,
      startKey: startKey,
      startDate: moment(appliedFilters?.dateRange?.startDate, 'DD-MM-YYYY')
        .startOf('day')
        .toISOString(),
      endDate: moment(appliedFilters?.dateRange?.endDate, 'DD-MM-YYYY')
        .startOf('day')
        .toISOString(),
      ...(appliedStatus === 'AssignedToMe'
        ? { assignedToMe: true }
        : appliedStatus
          ? { category: appliedStatus }
          : {}),
    });
  };

  useFocusEffect(
    useCallback(() => {
      if (nextToken === 'stop') return;
      conversationsListApiCall();
    }, [appliedFilters, nextToken, startKey])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        resetPageNo();
        setNextToken(undefined);
        setStartKey(undefined);
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.CONVERSATIONS,
          })
        );
      };
    }, [])
  );

  useEffect(() => {
    if (conversationsApiResponse.isSuccess && conversationsApiResponse.data) {
      const newData = conversationsApiResponse.data.data ?? [];

      setConversationsData((prevData) => {
        if (isUndefined(nextToken)) {
          return newData;
        }
        const existingIds = new Set(prevData.map((c) => c.conversationId));
        const merged = [
          ...prevData,
          ...newData.filter((c) => !existingIds.has(c.conversationId)),
        ];

        return merged;
      });
    }
  }, [conversationsApiResponse, nextToken]);

  useEffect(() => {
    if (currentConversation && currentConversation.conversationId) {
      setConversationsData((prevData) =>
        prevData.map((conv) =>
          conv.conversationId === currentConversation.conversationId
            ? {
                ...conv,
                status: currentConversation.status,
                metadata: currentConversation.metadata,
              }
            : conv
        )
      );
    }
  }, [currentConversation]);

  useEffect(() => {
    paginate(
      conversationsApiResponse,
      conversationsApiResponse?.data?.data,
      () => {}
    );
  }, [conversationsApiResponse]);

  const handleEndReached = () => {
    const data = conversationsApiResponse?.data;
    if (!data) return;

    const nextCursor = data.pagination?.nextCursor;

    if (!nextCursor) {
      setNextToken('stop');
      setStartKey(undefined);
      return;
    }

    if (nextCursor.lastMessageAt) {
      setNextToken(nextCursor.lastMessageAt);
    }

    if (nextCursor.startKey) {
      setStartKey(nextCursor.startKey);
    }
  };

  return {
    conversationsData,
    nextToken,
    refreshing,
    onRefresh,
    handleEndReached,
    isPageLoading: conversationsApiResponse?.isFetching,
    loading: config?.loading,
  };
};

import { useCallback, useEffect, useState } from 'react';
import moment from 'moment';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import {
  ConversationData,
  dispatch,
  getCurrentConversation,
  getMobileAppliedFilterByScreen,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  updateConversationChannelId,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
  useLazyGetConversationsQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { isUndefined } from 'lodash';
import { DEFAULT_DATE_RANGE_MAP, ZONOAPPROUTES } from '../../../constants';

export const useConversationsList = () => {
  const navigation = useNavigation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const currentConversation = useAppSelector(getCurrentConversation);

  const [channelDetailsApi] = useLazyGetChannelDetailsQuery();
  const [fetchConversationsApi, conversationsApiResponse] =
    useLazyGetConversationsQuery();
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CONVERSATIONS)
  );
  const { config, paginate } = usePagination();

  const [refreshing, setRefreshing] = useState(false);
  const [nextToken, setNextToken] = useState<string | undefined>(undefined);
  const [startKey, setStartKey] = useState<string | undefined>(undefined);

  const [conversationsData, setConversationsData] = useState<
    ConversationData[]
  >([]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  }, []);

  useEffect(() => {
    setNextToken(undefined);
    setStartKey(undefined);
  }, [appliedFilters, refreshing]);

  const conversationsListApiCall = () => {
    const appliedStatus =
      appliedFilters?.listFilter?.[ListFilterKeys.ConversationStatus]?.[0]?.id;
    const appliedDateRange =
      appliedFilters?.dateRange ||
      DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.CONVERSATIONS];

    fetchConversationsApi({
      sellerWorkspaceId: workspaceId,
      limit: 20,
      lastMessageAt: nextToken,
      startKey: startKey,
      startDate: moment(appliedDateRange?.startDate, 'DD-MM-YYYY')
        .startOf('day')
        .toISOString(),
      endDate: moment(appliedDateRange?.endDate, 'DD-MM-YYYY')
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
    }, [appliedFilters, nextToken, startKey, refreshing])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        setNextToken(undefined);
        setStartKey(undefined);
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

  const onCoversationItemPress = (item: ConversationData) => {
    dispatch(updateCurrentConversation(item));

    const payload = {
      workspaceId,
      sellerWorkspaceId: workspaceId,
      customerId: item?.customerId,
      channelType: 'C',
    };
    channelDetailsApi(payload)
      .unwrap()
      .then((data) => {
        if (data) dispatch(updateConversationChannelId(data?.id));
      });

    setTimeout(() => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_DETAILS_SCREEN,
        params: {
          conversationId: item?.conversationId,
        },
      });
    }, 100);
  };

  return {
    conversationsData,
    nextToken,
    refreshing,
    onRefresh,
    handleEndReached,
    isPageLoading: conversationsApiResponse?.isFetching,
    loading: config?.loading,
    onCoversationItemPress,
  };
};

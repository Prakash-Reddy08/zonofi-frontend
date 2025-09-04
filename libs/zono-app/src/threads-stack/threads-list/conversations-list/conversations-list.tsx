import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  ConversationData,
  getMobileAppliedFilterByScreen,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
  useLazyGetConversationsQuery,
  useLazyGetConversationStatusesQuery,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import { isEmpty, isUndefined } from 'lodash';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { EmptyStateView, ListShimmerLoader } from '../../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';
import { ChipFilter } from '../../../smart-filter';
import { usePagination } from '../../../helpers';
import { ActivityIndicator } from 'react-native-paper';
import { ConversationCard } from './conversation-card';
import { SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';

export const ConversationsList: React.FC = () => {
  const openSwipeableRef = useRef<SwipeableMethods | null>(null);

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchConversationsApi, conversationsApiResponse] =
    useLazyGetConversationsQuery();
  const [fetchConversationStatuses] = useLazyGetConversationStatusesQuery();
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CONVERSATIONS),
  );
  const { config, paginate, resetPageNo } = usePagination();

  const [nextToken, setNextToken] = useState<string | undefined>(undefined);
  const [conversationsData, setConversationsData] = useState<
    ConversationData[]
  >([]);

  useEffect(() => {
    resetPageNo();
    setNextToken(undefined);
  }, [appliedFilters]);

  useEffect(() => {
    resetPageNo();
    setNextToken(undefined);

    fetchConversationStatuses({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (nextToken === 'stop') return;
      const appliedStatus =
        appliedFilters?.listFilter?.[ListFilterKeys.ConversationStatus]?.[0]
          ?.id;

      fetchConversationsApi({
        sellerWorkspaceId: workspaceId,
        limit: 20,
        lastMessageAt: nextToken,
        startDate: moment(appliedFilters?.dateRange?.startDate, 'DD-MM-YYYY')
          .startOf('day')
          .toISOString(),
        endDate: moment(appliedFilters?.dateRange?.endDate, 'DD-MM-YYYY')
          .add(1, 'days')
          .startOf('day')
          .toISOString(),
        ...(appliedStatus === 'AssignedToMe'
          ? { assignedToMe: true }
          : appliedStatus
            ? { category: appliedStatus }
            : {}),
      });
    }, [appliedFilters, nextToken]),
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
    paginate(
      conversationsApiResponse,
      conversationsApiResponse?.data?.data,
      () => {},
    );
  }, [conversationsApiResponse]);

  const handleEndReached = () => {
    const data = conversationsApiResponse?.data;
    if (!data) return;

    const nextCursor = data.pagination?.nextCursor;

    if (!nextCursor) {
      setNextToken('stop');
      return;
    }

    if (nextCursor.lastMessageAt) {
      setNextToken(nextCursor.lastMessageAt);
    }
  };

  const handleSwipeOpen = (swipeable: SwipeableMethods | null) => {
    if (openSwipeableRef?.current && openSwipeableRef?.current !== swipeable) {
      openSwipeableRef.current.close();
    }
    openSwipeableRef.current = swipeable;
  };

  const handleSwipeClose = (swipeable: SwipeableMethods | null) => {
    if (openSwipeableRef?.current === swipeable) {
      openSwipeableRef.current = null;
    }
  };

  return (
    <View style={[globalStyles.flex1]}>
      <ChipFilter
        screen={MobileSiftScreen.CONVERSATIONS}
        filterKey={ListFilterKeys.ConversationStatus}
        containerStyle={[{ backgroundColor: colors['lightTheme'].white }]}
      />

      {isUndefined(nextToken) && config.loading ? (
        <ListShimmerLoader
          height={ACTUAL_HEIGHT * 0.15}
          width={ACTUAL_WIDTH * 0.94}
        />
      ) : isEmpty(conversationsData) ? (
        <EmptyStateView
          headerText={'No conversations found'}
          icon={<SVGS.NoProduct />}
        />
      ) : (
        <FlatList
          data={conversationsData}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item?.conversationId}
          renderItem={({ item }: { item: ConversationData }) => (
            <ConversationCard
              key={item?.conversationId}
              item={item}
              onItemPress={() => {}}
              onMorePress={() => {}}
              onAssignPress={() => {}}
              onSwipeOpen={handleSwipeOpen}
              onSwipeClose={handleSwipeClose}
            />
          )}
          onEndReachedThreshold={0.1}
          onEndReached={handleEndReached}
          contentContainerStyle={[
            globalStyles.pT12,
            globalStyles.pB100,
            globalStyles.pH12,
          ]}
          ListFooterComponent={
            conversationsApiResponse.isFetching ? (
              <ActivityIndicator
                color={colors['lightTheme'].jetBlack}
                size={'small'}
              />
            ) : null
          }
        />
      )}
    </View>
  );
};

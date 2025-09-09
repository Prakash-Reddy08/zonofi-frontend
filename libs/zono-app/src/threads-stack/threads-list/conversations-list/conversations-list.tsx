import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, RefreshControl, TouchableOpacity, View } from 'react-native';
import {
  clearMobileAppliedFiltersByScreen,
  ConversationData,
  dispatch,
  getCurrentConversation,
  getMobileAppliedFilterByScreen,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetConversationsQuery,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { isEmpty, isUndefined } from 'lodash';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { EmptyStateView, ListShimmerLoader, Text } from '../../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, ZONOAPPROUTES } from '../../../constants';
import { ChipFilter } from '../../../smart-filter';
import { usePagination } from '../../../helpers';
import { ActivityIndicator } from 'react-native-paper';
import { ConversationCard } from './conversation-card';

interface ConversationsListProps {
  onMorePress: (val: { id: string; name: string; status: string }) => void;
  onAssignMemberPress: (val: { id: string; name: string }) => void;
  onCalendarPress?: () => void;
}

export const ConversationsList: React.FC<ConversationsListProps> = ({
  onMorePress,
  onAssignMemberPress,
  onCalendarPress,
}) => {
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentConversation = useAppSelector(getCurrentConversation);

  const [fetchConversationsApi, conversationsApiResponse] =
    useLazyGetConversationsQuery();
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CONVERSATIONS),
  );
  const { config, paginate, resetPageNo } = usePagination();

  const [refreshing, setRefreshing] = useState(false);
  const [nextToken, setNextToken] = useState<string | undefined>(undefined);
  const [conversationsData, setConversationsData] = useState<
    ConversationData[]
  >([]);
  const [openConversationId, setOpenConversationId] = useState<string | null>(
    null,
  );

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
  }, [appliedFilters, refreshing]);

  const conversationsListApiCall = () => {
    const appliedStatus =
      appliedFilters?.listFilter?.[ListFilterKeys.ConversationStatus]?.[0]?.id;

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
  };

  useFocusEffect(
    useCallback(() => {
      if (nextToken === 'stop') return;
      conversationsListApiCall();
    }, [appliedFilters, nextToken]),
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        resetPageNo();
        setNextToken(undefined);

        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.CONVERSATIONS,
          }),
        );
      };
    }, []),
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
            : conv,
        ),
      );
    }
  }, [currentConversation]);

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

  const handleSwipeOpen = (id: string) => {
    setOpenConversationId(id);
  };

  const handleSwipeClose = (id: string) => {
    if (openConversationId === id) {
      setOpenConversationId(null);
    }
  };

  const dateRange = [
    {
      id: 'today',
      icon: 'T',
      isIcon: false,
      onPress: () => {},
      isSelected: false,
    },
    {
      id: 'yesterday',
      icon: 'Y',
      isIcon: false,
      onPress: () => {},
      isSelected: false,
    },
    {
      id: 'custom',
      icon: <SVGS.CalendarIcon />,
      isIcon: true,
      onPress: onCalendarPress,
    },
  ];

  return (
    <View style={[globalStyles.flex1]}>
      <View
        style={[
          globalStyles.pL16,
          globalStyles.pV10,
          globalStyles.flexRowAlCenter,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.borderRd50,
            { backgroundColor: colors['lightTheme'].snowColor },
          ]}
        >
          {dateRange.map(({ id, icon, isSelected, isIcon, onPress }) => {
            return (
              <TouchableOpacity
                key={id}
                onPress={onPress}
                style={[
                  globalStyles.pV10,
                  globalStyles.pL14,
                  globalStyles.pR12,
                  globalStyles.alCentJcCenter,
                  {
                    backgroundColor: isSelected
                      ? colors['lightTheme'].brandiesBlue
                      : undefined,
                  },
                  isSelected && globalStyles.borderRd50,
                ]}
              >
                {isIcon ? (
                  icon
                ) : (
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold14,
                      {
                        color: isSelected
                          ? colors['lightTheme'].white
                          : colors['lightTheme'].black,
                      },
                    ]}
                  >
                    {icon}
                  </Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
        <ChipFilter
          screen={MobileSiftScreen.CONVERSATIONS}
          filterKey={ListFilterKeys.ConversationStatus}
          containerStyle={[
            globalStyles.pV0,
            globalStyles.pT0,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        />
      </View>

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
              onItemPress={() => {
                dispatch(updateCurrentConversation(item));
                // @ts-ignore
                navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
                  screen: ZONOAPPROUTES.CONVERSATION_DETAILS_SCREEN,
                });
              }}
              onMorePress={(id, name, status) =>
                onMorePress({ id, name, status })
              }
              onAssignMemberPress={(id, name) =>
                onAssignMemberPress({ id, name })
              }
              isOpen={openConversationId === item.conversationId}
              onSwipeOpen={() => handleSwipeOpen(item.conversationId)}
              onSwipeClose={() => handleSwipeClose(item.conversationId)}
            />
          )}
          onEndReachedThreshold={0.1}
          onEndReached={handleEndReached}
          contentContainerStyle={[globalStyles.pT12, globalStyles.pB100]}
          ListFooterComponent={
            conversationsApiResponse.isFetching ? (
              <ActivityIndicator
                color={colors['lightTheme'].jetBlack}
                size={'small'}
              />
            ) : null
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
};

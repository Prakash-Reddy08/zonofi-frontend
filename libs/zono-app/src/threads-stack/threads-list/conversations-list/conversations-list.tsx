import React from 'react';
import { RefreshControl, View } from 'react-native';
import {
  ConversationData,
  dispatch,
  updateCurrentConversation,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { isEmpty, isUndefined } from 'lodash';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { EmptyStateView, ListShimmerLoader, Text } from '../../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, ZONOAPPROUTES } from '../../../constants';
import { ActivityIndicator } from 'react-native-paper';
import { ConversationCard } from './conversation-card';
import { ConversationFilterComp } from './conversation-filter-comp';
import { Strings } from '../../../locales';
import { FilterSelectionItemOptions } from '../../../types';
import { useConversationsList } from '../hooks';
import { LegendList } from '@legendapp/list';

interface ConversationsListProps {
  onMorePress: (val: { id: string; name: string; status: string }) => void;
  onAssignMemberPress: (val: { id: string; name: string }) => void;
  onFilterPress?: () => void;
  openAppliedFilters?: (filter: FilterSelectionItemOptions) => void;
}

export const ConversationsList: React.FC<ConversationsListProps> = ({
  onMorePress,
  onAssignMemberPress,
  onFilterPress,
  openAppliedFilters,
}) => {
  const navigation = useNavigation();
  const {
    conversationsData,
    nextToken,
    refreshing,
    onRefresh,
    handleEndReached,
    isPageLoading,
    loading,
  } = useConversationsList();

  const handleSwipeOpen = (id: string) => {};

  const handleSwipeClose = (id: string) => {};

  return (
    <View style={[globalStyles.flex1]}>
      {/* chip fitler with date range */}
      <ConversationFilterComp
        onFilterPress={onFilterPress}
        openAppliedFilters={openAppliedFilters}
      />

      {isUndefined(nextToken) && loading ? (
        <ListShimmerLoader
          height={ACTUAL_HEIGHT * 0.15}
          width={ACTUAL_WIDTH * 0.94}
        />
      ) : isEmpty(conversationsData) ? (
        <EmptyStateView
          headerText={Strings.NO_CONVERSATION}
          icon={<SVGS.NoProduct />}
        />
      ) : (
        <LegendList
          data={conversationsData}
          estimatedItemSize={180}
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
              isOpen={false}
              onSwipeOpen={() => handleSwipeOpen(item.conversationId)}
              onSwipeClose={() => handleSwipeClose(item.conversationId)}
            />
          )}
          onEndReachedThreshold={0.1}
          onEndReached={handleEndReached}
          contentContainerStyle={[globalStyles.pT12, globalStyles.pB100]}
          ListFooterComponent={
            isPageLoading ? (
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

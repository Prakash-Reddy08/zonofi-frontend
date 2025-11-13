import React from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import { ConversationData } from '@zonofi/seller-rtk-store';
import { isEmpty, isUndefined } from 'lodash';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { EmptyStateView, ListShimmerLoader } from '../../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';
import { ActivityIndicator } from 'react-native-paper';
import { ConversationCard } from './conversation-card';
import { Strings } from '../../../locales';
import { useConversationsList } from '../hooks';

interface ConversationsListProps {
  onMorePress: (val: { id: string; name: string; status: string }) => void;
  onAssignMemberPress: (val: { id: string; name: string }) => void;
}

export const ConversationsList: React.FC<ConversationsListProps> = ({
  onMorePress,
  onAssignMemberPress,
}) => {
  const {
    conversationsData,
    nextToken,
    refreshing,
    onRefresh,
    handleEndReached,
    isPageLoading,
    loading,
    onCoversationItemPress,
  } = useConversationsList();

  return (
    <View style={[globalStyles.flex1]}>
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
        <FlatList
          data={conversationsData}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `${item?.conversationId}-${index}`}
          renderItem={({ item }: { item: ConversationData }) => (
            <ConversationCard
              key={item?.conversationId}
              item={item}
              onItemPress={() => onCoversationItemPress(item)}
              onMorePress={(id, name, status) =>
                onMorePress({ id, name, status })
              }
              onAssignMemberPress={(id, name) =>
                onAssignMemberPress({ id, name })
              }
            />
          )}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.6}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={[globalStyles.pT12, globalStyles.pB100]}
          ListFooterComponent={
            isPageLoading ? (
              <ActivityIndicator
                color={colors['lightTheme'].jetBlack}
                size="small"
              />
            ) : null
          }
        />
      )}
    </View>
  );
};

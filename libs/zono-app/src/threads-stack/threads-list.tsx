import React from 'react';
import { FlashList } from '@shopify/flash-list/src';
import { ChannelDetails, ChannelTypeEnum } from '@zonofi/seller-rtk-store';
import { RefreshControl, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { ThreadItem } from './thread-item';
import { EmptyStateView, ListShimmerLoader, Text } from '../common';
import { SVGS } from '../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { ClosedThreadActionHeader } from './closed-thread-action-header';

interface ThreadsListProps {
  threads: ChannelDetails[];
  type: ChannelTypeEnum;
  closedIssueThreadsCount: number;
  onNavigateClosedThreads: () => void;
  isLoading: boolean;
}

export const ThreadsList: React.FC<ThreadsListProps> = ({
  threads,
  type,
  closedIssueThreadsCount,
  onNavigateClosedThreads,
  isLoading,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);
  const updateRefresh = (val: boolean) => {
    setRefreshing(val);
  };

  if (threads.length === 0 || type === ChannelTypeEnum.PRINCIPAL) {
    return (
      <View style={[globalStyles.flex1, globalStyles.flexColAlCenterJcCenter]}>
        <Text
          style={[
            globalStyles.ttHovesMedium18,
            { color: colors['lightTheme'].textPrimaryGrey },
          ]}
        >
          {type === ChannelTypeEnum.PRINCIPAL
            ? Strings.EMPTY_CHANNELS_TEXT
            : Strings.NO_THREADS_FOUND}
        </Text>
      </View>
    );
  }

  const threadsData = threads.sort(
    (a, b) =>
      Number(b.latestMessageTimeToken || '0') -
      Number(a.latestMessageTimeToken || '0')
  );

  return isLoading ? (
    <ListShimmerLoader
      paddingTop={10}
      height={ACTUAL_HEIGHT * 0.1}
      width={ACTUAL_WIDTH * 0.9}
    />
  ) : (
    <FlashList
      data={threadsData}
      estimatedItemSize={180}
      contentContainerStyle={{
        backgroundColor: colors['lightTheme'].white,
      }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <ThreadItem key={item.id} data={item} isLoading={isLoading} />
      )}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={() => <Divider style={[globalStyles.divider]} />}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => updateRefresh(false)}
        />
      }
      ListEmptyComponent={
        <EmptyStateView icon={<SVGS.Threads />} headerText="No Thread Found!" />
      }
      ListHeaderComponent={
        type === ChannelTypeEnum.ISSUETHREAD ? (
          <ClosedThreadActionHeader
            count={closedIssueThreadsCount}
            onPress={onNavigateClosedThreads}
          />
        ) : null
      }
      extraData={isLoading}
    />
  );
};

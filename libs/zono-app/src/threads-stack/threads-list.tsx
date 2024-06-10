import React from 'react';
import { FlashList } from '@shopify/flash-list/src';
import { ChannelDetails } from '@zonofi/seller-rtk-store';
import { RefreshControl } from 'react-native';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { ThreadItem } from './thread-item';
import { EmptyStateView } from '../common';
import { SVGS } from '../assets';

interface ThreadsListProps {
  threads: ChannelDetails[];
}

export const ThreadsList: React.FC<ThreadsListProps> = ({ threads }) => {
  const [refreshing, setRefreshing] = React.useState(false);
  const updateRefresh = (val: boolean) => {
    setRefreshing(val);
  };

  return (
    <FlashList
      data={threads}
      estimatedItemSize={180}
      contentContainerStyle={{
        backgroundColor: colors['lightTheme'].white,
      }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => <ThreadItem key={index} data={item} />}
      keyExtractor={(_, index) => `${index}`}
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
    />
  );
};

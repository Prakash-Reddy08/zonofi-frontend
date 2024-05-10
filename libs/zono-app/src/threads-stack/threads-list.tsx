import React from 'react';
import { FlashList } from '@shopify/flash-list/src';
import { ThreadListItem } from '@zonofi/seller-rtk-store';
import { RefreshControl } from 'react-native';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { ThreadItem } from './thread-item';

interface ThreadsListProps {
  threads: ThreadListItem[];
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
        paddingBottom: 10,
        backgroundColor: colors['lightTheme'].white,
        paddingTop: 16,
      }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => <ThreadItem key={index} data={item} />}
      keyExtractor={(_, index) => `${index}`}
      ItemSeparatorComponent={() => (
        <Divider style={[globalStyles.divider, globalStyles.mV16]} />
      )}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => updateRefresh(false)}
        />
      }
    />
  );
};

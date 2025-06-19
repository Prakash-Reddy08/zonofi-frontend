import React, { memo, useCallback, useEffect, useMemo } from 'react';
import { RefreshControl } from 'react-native';
import {
  ChannelDetails,
  getMobileAppliedFilterByScreen,
  MobileSiftScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors } from '../../styles';
import { ThreadItem } from './thread-item';
import { ClosedThreadActionHeader } from './closed-thread-action-header';
import { ChannelCustomType } from '@zonofi/chats-common';
import { ThreadsListLoader } from './list-common/threads-list-loader';
import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native';
import { useGetThreadsList } from '../../hooks';
import { BottomNavigationStackParamList } from '../../navigation';
import { LegendList } from '@legendapp/list';
import { ItemSeparator } from './list-common/item-separator';
import { ListEmptyComponent } from './list-common/list-empty-component';
import { FooterLoader } from './list-common/footer-loader';

export interface ThreadsSection {
  title: string;
  data: ChannelDetails[];
}

interface ThreadsListProps {
  type: ChannelCustomType;
  screen: MobileSiftScreen;
  isArchive?: boolean;
}

const ListHeaderComponent: React.FC<{
  type: ChannelCustomType;
  isArchive: boolean;
}> = ({ type, isArchive }) => {
  if (type === ChannelCustomType.IssueThread && !isArchive)
    return <ClosedThreadActionHeader />;
  return null;
};

const ThreadsListContainer: React.FC<ThreadsListProps> = ({
  type,
  screen,
  isArchive = false,
}) => {
  const { params } =
    useRoute<RouteProp<BottomNavigationStackParamList, 'ThreadsScreen'>>();

  const { fetchThreadsList, isLoadingThreads, threads, isFilterApplied } =
    useGetThreadsList({ screen });

  const [refreshing, setRefreshing] = React.useState<boolean>(false);
  const dataLength = useMemo(() => {
    return threads.length;
  }, [threads.length]);
  const appliedFilters = useAppSelector(getMobileAppliedFilterByScreen(screen));

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const fetchData = ({ refresh }: { refresh: boolean }) => {
    fetchThreadsList({
      type: type,
      refresh,
      isClosedIssues: type === ChannelCustomType.IssueThread && isArchive,
    });
  };

  const onEndReached = () => {
    if (dataLength !== 0) {
      fetchData({ refresh: false });
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (dataLength === 0) {
        fetchData({ refresh: false });
      }
    }, [dataLength, type])
  );

  useEffect(() => {
    if (refreshing || params?.refetch) {
      fetchData({ refresh: true });
    }
  }, [refreshing, params?.refetch, isFilterApplied, appliedFilters, type]);

  if (isLoadingThreads && threads.length === 0) return <ThreadsListLoader />;

  return (
    <LegendList
      recycleItems
      data={threads}
      estimatedItemSize={180}
      contentContainerStyle={{ backgroundColor: colors['lightTheme'].white }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }: { item: ChannelDetails }) => (
        <ThreadItem key={item.id} data={item} />
      )}
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={<ListEmptyComponent />}
      ListHeaderComponent={
        <ListHeaderComponent type={type} isArchive={isArchive} />
      }
      ListFooterComponent={<FooterLoader isLoading={isLoadingThreads} />}
      onEndReachedThreshold={0.5}
      onEndReached={onEndReached}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

export const ThreadsList = memo(ThreadsListContainer);

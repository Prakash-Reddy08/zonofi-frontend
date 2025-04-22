import {
  ChannelDetails,
  getBuyerOrSeller,
  getWorkspaceId,
  MobileSiftScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { memo, useCallback, useEffect, useMemo } from 'react';
import { Divider, EmptyStateView, SectionList, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ThreadItem } from './thread-item';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ClosedThreadActionHeader } from './closed-thread-action-header';
import { ChannelCustomType, sortThreads } from '@zonofi/chats-common';
import { FlashList } from '@shopify/flash-list/src';
import { ThreadsListLoader } from './threads-list-loader';
import { RefreshControl } from 'react-native';
import { ThreadsScreenTabs } from '../../types';
import { isNull } from 'lodash';
import { RouteItem } from './route-item';
import { useFocusEffect } from '@react-navigation/native';
import { useGetThreadsList } from '../../hooks';

export interface ThreadsSection {
  title: string;
  data: ChannelDetails[];
}

const THREADS_SCREEN_TABS_MAP = {
  [ThreadsScreenTabs.Routes]: ChannelCustomType.CustomerThread,
  [ThreadsScreenTabs.Customers]: ChannelCustomType.CustomerThread,
  [ThreadsScreenTabs.Issues]: ChannelCustomType.IssueThread,
  [ThreadsScreenTabs.Groups]: ChannelCustomType.GroupThread,
};

interface ThreadsListProps {
  type: ThreadsScreenTabs | null;
  onActiveCheckIn: () => void;
  currentTab: ThreadsScreenTabs;
  screen: MobileSiftScreen;
}

const RenderTitle: React.FC<{ title: string }> = ({ title }) => {
  return (
    <Text
      style={[
        globalStyles.pV8,
        globalStyles.pH20,
        globalStyles.ttHovesDemiBold10,
        globalStyles.lineHeight18,
        globalStyles.letterSpaceOneAndtwoTenth,
        {
          color: colors['lightTheme'].primaryTextBlack,
          backgroundColor: colors['lightTheme'].background,
        },
      ]}
    >
      {title.toUpperCase()}
    </Text>
  );
};

const ListEmptyComponent: React.FC<{ type: ThreadsScreenTabs | null }> = ({
  type,
}) => {
  return (
    <EmptyStateView
      icon={<SVGS.Threads />}
      headerText={
        type === ThreadsScreenTabs.Routes
          ? Strings.NO_ROUTES_FOUND
          : Strings.NO_THREADS_FOUND
      }
    />
  );
};

const ListHeaderComponent: React.FC<{ type: ThreadsScreenTabs | null }> = ({
  type,
}) => {
  if (isNull(type) || type === ThreadsScreenTabs.Issues)
    return <ClosedThreadActionHeader />;
  return null;
};

const ItemSeparatorComponent: React.FC = () => {
  return <Divider style={[globalStyles.divider]} />;
};

const ThreadsListContainer: React.FC<ThreadsListProps> = ({
  type,
  onActiveCheckIn,
  currentTab,
  screen,
}) => {
  console.log('ThreadsList re-rendered');
  const { fetchThreadsList, isLoadingThreads, getRoutes, threads, routes } =
    useGetThreadsList({
      screen,
    });

  const isBuyerAndSeller = useAppSelector(getBuyerOrSeller) === 'both';
  const workspaceId = useAppSelector(getWorkspaceId);
  const [refreshing, setRefreshing] = React.useState<boolean>(false);
  const dataLength = useMemo(() => {
    if (type === ThreadsScreenTabs.Routes) return routes.length;
    return threads.length;
  }, [routes.length, threads.length, type]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  console.log('ThreadsList threads', threads);

  const fetchData = () => {
    if (type === ThreadsScreenTabs.Routes) {
      getRoutes();
    } else {
      fetchThreadsList(
        type ? THREADS_SCREEN_TABS_MAP[type] : ChannelCustomType.All
      );
    }
  };

  const onEndReached = () => {
    if (dataLength !== 0 && type !== ThreadsScreenTabs.Routes) {
      fetchData();
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (type === currentTab && dataLength === 0) {
        console.log('here -> line:138', type, currentTab, dataLength);
        fetchData();
      }
    }, [currentTab, dataLength, type])
  );

  useEffect(() => {
    if (refreshing) fetchData();
  }, [refreshing, type]);

  if (isLoadingThreads) return <ThreadsListLoader />;

  if (isBuyerAndSeller) {
    const principals = threads.filter(
      ({ sellerWorkspaceId }) => sellerWorkspaceId !== workspaceId
    );

    const customers = threads.filter(
      ({ sellerWorkspaceId }) => sellerWorkspaceId === workspaceId
    );

    const parties = [
      {
        title: `${principals.length} ${Strings.PRINCIPALS}`,
        data: sortThreads(principals),
      },
      {
        title: `${customers.length} ${Strings.CUSTOMERS}`,
        data: sortThreads(customers),
      },
    ];

    return (
      <SectionList<ChannelDetails>
        estimatedItemSize={180}
        contentContainerStyle={{ backgroundColor: colors['lightTheme'].white }}
        sections={parties}
        renderListItem={(item) => <ThreadItem key={item.id} data={item} />}
        renderTitle={(title) => <RenderTitle title={title} />}
        ItemSeparatorComponent={ItemSeparatorComponent}
        ListEmptyComponent={<ListEmptyComponent type={type} />}
        ListHeaderComponent={<ListHeaderComponent type={type} />}
        onEndReachedThreshold={0.5}
        onEndReached={onEndReached}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    );
  }

  if (type === ThreadsScreenTabs.Routes)
    return (
      <FlashList
        data={routes}
        estimatedItemSize={180}
        contentContainerStyle={{ backgroundColor: colors['lightTheme'].white }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <RouteItem key={item.channelId} data={item} />
        )}
        ItemSeparatorComponent={ItemSeparatorComponent}
        ListEmptyComponent={<ListEmptyComponent type={type} />}
        onEndReachedThreshold={0.5}
        onEndReached={onEndReached}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    );

  return (
    <FlashList
      data={threads}
      estimatedItemSize={180}
      contentContainerStyle={{ backgroundColor: colors['lightTheme'].white }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <ThreadItem
          key={item.id}
          data={item}
          onActiveCheckIn={onActiveCheckIn}
        />
      )}
      ItemSeparatorComponent={ItemSeparatorComponent}
      ListEmptyComponent={<ListEmptyComponent type={type} />}
      ListHeaderComponent={<ListHeaderComponent type={type} />}
      onEndReachedThreshold={0.5}
      onEndReached={onEndReached}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

export const ThreadsList = memo(ThreadsListContainer);

import React, { memo, useCallback, useEffect, useMemo } from 'react';
import { RefreshControl, View } from 'react-native';
import {
  ChannelDetails,
  getBuyerOrSeller,
  getMobileAppliedFilterByScreen,
  getWorkspaceId,
  MobileSiftScreen,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { Divider, EmptyStateView, SectionList, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ThreadItem } from './thread-item';
import { SVGS } from '../../assets';
import { ACTUAL_HEIGHT, Strings } from '../../constants';
import { ClosedThreadActionHeader } from './closed-thread-action-header';
import { ChannelCustomType, sortThreads } from '@zonofi/chats-common';
import { FlashList } from '@shopify/flash-list/src';
import { ThreadsListLoader } from './threads-list-loader';
import { ThreadsScreenTabs } from '../../types';
import { RouteItem } from './route-list/route-item';
import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native';
import { useGetThreadsList } from '../../hooks';
import { ActivityIndicator } from 'react-native-paper';
import { isNull } from 'lodash';
import { BottomNavigationStackParamList } from '../../navigation';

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
  isArchive?: boolean;
  routeChannelId?: string;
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

const ListHeaderComponent: React.FC<{
  type: ThreadsScreenTabs | null;
  isArchive: boolean;
}> = ({ type, isArchive }) => {
  if ((isNull(type) || type === ThreadsScreenTabs.Issues) && !isArchive)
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
  isArchive = false,
  routeChannelId = '',
}) => {
  const { params } =
    useRoute<RouteProp<BottomNavigationStackParamList, 'ThreadsScreen'>>();

  const {
    fetchThreadsList,
    isLoadingThreads,
    getRoutes,
    threads,
    routes,
    isFilterApplied,
  } = useGetThreadsList({
    screen,
    routeChannelId,
  });

  const isBuyerAndSeller = useAppSelector(getBuyerOrSeller) === 'both';
  const workspaceId = useAppSelector(getWorkspaceId);
  const [refreshing, setRefreshing] = React.useState<boolean>(false);
  const dataLength = useMemo(() => {
    if (type === ThreadsScreenTabs.Routes) return routes.length;
    return threads.length;
  }, [routes.length, threads.length, type]);
  const appliedFilters = useAppSelector(getMobileAppliedFilterByScreen(screen));
  const loggedInUserType = useGetLoggedInUserType();

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const fetchData = ({ refresh }: { refresh: boolean }) => {
    if (loggedInUserType === 'sales' && type === ThreadsScreenTabs.Routes) {
      getRoutes();
    } else {
      fetchThreadsList({
        type: type ? THREADS_SCREEN_TABS_MAP[type] : ChannelCustomType.All,
        refresh,
        isClosedIssues: type === ThreadsScreenTabs.Issues && isArchive,
      });
    }
  };

  const onEndReached = () => {
    if (dataLength !== 0 && type !== ThreadsScreenTabs.Routes) {
      fetchData({ refresh: false });
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (type === currentTab && dataLength === 0) {
        fetchData({ refresh: false });
      }
    }, [currentTab, dataLength, type])
  );

  useEffect(() => {
    if (refreshing || params?.refetch) {
      fetchData({ refresh: true });
    }
  }, [refreshing, params?.refetch]);

  useEffect(() => {
    if (routeChannelId) {
      fetchData({ refresh: false });
    }
  }, [routeChannelId]);

  useEffect(() => {
    if (type === currentTab) {
      fetchData({ refresh: false });
    }
  }, [isFilterApplied, appliedFilters, type, currentTab]);

  if (isLoadingThreads && threads.length === 0) return <ThreadsListLoader />;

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
        ListHeaderComponent={
          <ListHeaderComponent type={type} isArchive={isArchive} />
        }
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
      ListHeaderComponent={
        <ListHeaderComponent type={type} isArchive={isArchive} />
      }
      ListFooterComponent={
        isLoadingThreads ? (
          <View
            style={[
              { height: ACTUAL_HEIGHT * 0.1 },
              globalStyles.alCentJcCenter,
            ]}
          >
            <ActivityIndicator
              size={'small'}
              color={colors['lightTheme'].black}
            />
          </View>
        ) : null
      }
      onEndReachedThreshold={0.5}
      onEndReached={onEndReached}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

export const ThreadsList = memo(ThreadsListContainer);

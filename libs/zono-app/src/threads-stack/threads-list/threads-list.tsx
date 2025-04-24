import { ChannelByFolder, ChannelDetails } from '@zonofi/seller-rtk-store';
import React, { useCallback } from 'react';
import { Divider, EmptyStateView, SectionList, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ThreadItem } from './thread-item';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ClosedThreadActionHeader } from './closed-thread-action-header';
import {
  ChannelCustomType,
  useGetPaginatedThreadsList,
} from '@zonofi/chats-common';
import { FlashList } from '@shopify/flash-list/src';
import { ThreadsListLoader } from './threads-list-loader';
import { RefreshControl } from 'react-native';
import { ThreadsScreenTabs } from '../../types';
import { RouteItem } from './route-item';
import { useFocusEffect } from '@react-navigation/native';
import { isNull } from 'lodash';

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
  data: ChannelDetails[] | ThreadsSection[] | ChannelByFolder[];
  type: ThreadsScreenTabs | null;
  isLoading: boolean;
  filtersApplied: boolean;
  onActiveCheckIn: () => void;
  currentTab: ThreadsScreenTabs;
  isArchive?: boolean;
}

function isChannelByFolderArray(
  data: ChannelDetails[] | ThreadsSection[] | ChannelByFolder[]
): data is ChannelByFolder[] {
  return (
    Array.isArray(data) &&
    data.every((item) => 'customers' in item && !isNaN(Number(item.customers)))
  );
}

function isThreadsSectionArray(
  data: ChannelDetails[] | ThreadsSection[] | ChannelByFolder[]
): data is ThreadsSection[] {
  return (
    Array.isArray(data) &&
    data.every((item) => 'title' in item && 'data' in item)
  );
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

export const ThreadsList: React.FC<ThreadsListProps> = ({
  data,
  type,
  isLoading,
  filtersApplied,
  onActiveCheckIn,
  currentTab,
  isArchive = false,
}) => {
  const { fetchChannelMetadata, hasNextPage } = useGetPaginatedThreadsList(
    type ? THREADS_SCREEN_TABS_MAP[type] : ChannelCustomType.All
  );
  const [refreshing, setRefreshing] = React.useState<boolean>(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const onEndReached = () => {
    if (
      data.length !== 0 &&
      type !== ThreadsScreenTabs.Routes &&
      hasNextPage &&
      !filtersApplied
    ) {
      fetchChannelMetadata();
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (type === currentTab && data.length === 0) fetchChannelMetadata();
    }, [currentTab, data.length, fetchChannelMetadata, type])
  );

  React.useEffect(() => {
    if (refreshing) fetchChannelMetadata(true);
  }, [refreshing, fetchChannelMetadata]);

  if (isLoading) return <ThreadsListLoader />;

  if (isThreadsSectionArray(data))
    return (
      <SectionList<ChannelDetails>
        estimatedItemSize={180}
        contentContainerStyle={{ backgroundColor: colors['lightTheme'].white }}
        sections={data}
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

  if (isChannelByFolderArray(data))
    return (
      <FlashList
        data={data}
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
      data={data}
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
      onEndReachedThreshold={0.5}
      onEndReached={onEndReached}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

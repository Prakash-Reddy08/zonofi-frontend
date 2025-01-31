import { ChannelDetails } from '@zonofi/seller-rtk-store';
import React from 'react';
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

interface ThreadsSection {
  title: string;
  data: ChannelDetails[];
}

interface ThreadsListProps {
  data: ChannelDetails[] | ThreadsSection[];
  type: ChannelCustomType;
  isLoading: boolean;
  filtersApplied: boolean;
}

function isThreadsSectionArray(
  data: ChannelDetails[] | ThreadsSection[]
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

const ListEmptyComponent: React.FC = () => {
  return (
    <EmptyStateView
      icon={<SVGS.Threads />}
      headerText={Strings.NO_THREADS_FOUND}
    />
  );
};

const ListHeaderComponent: React.FC<{ type: ChannelCustomType }> = ({
  type,
}) => {
  if (['issuethread', 'all'].includes(type))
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
}) => {
  const { fetchChannelMetadata, hasNextPage } =
    useGetPaginatedThreadsList(type);
  const [refreshing, setRefreshing] = React.useState<boolean>(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const onEndReached = () => {
    if (hasNextPage && !filtersApplied) {
      fetchChannelMetadata();
    }
  };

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
        keyExtractor={(_, index) => `${index}`}
        ItemSeparatorComponent={ItemSeparatorComponent}
        ListEmptyComponent={<ListEmptyComponent />}
        ListHeaderComponent={<ListHeaderComponent type={type} />}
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
      renderItem={({ item }) => <ThreadItem key={item.id} data={item} />}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={ItemSeparatorComponent}
      ListEmptyComponent={<ListEmptyComponent />}
      ListHeaderComponent={<ListHeaderComponent type={type} />}
      onEndReachedThreshold={0.5}
      onEndReached={onEndReached}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

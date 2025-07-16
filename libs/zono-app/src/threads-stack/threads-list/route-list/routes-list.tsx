import { LegendList } from '@legendapp/list';
import { useFocusEffect } from '@react-navigation/native';
import {
  getUserData,
  getWorkspaceId,
  RouteScheduleResponse,
  useAppSelector,
  useLazyGetRouteScheduleQuery,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useState } from 'react';
import { RefreshControl } from 'react-native';
import { RouteItem } from './route-item';
import { ItemSeparator } from '../list-common/item-separator';
import { ListEmptyComponent } from '../list-common/list-empty-component';
import { Strings } from '../../../constants';
import { ThreadsListLoader } from '../list-common/threads-list-loader';

export const RoutesList: React.FC = () => {
  const [fetch, response] = useLazyGetRouteScheduleQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (teamMemberId) {
        fetch({ sellerWorkspaceId: workspaceId, teamMemberId });
      }
    }, [])
  );

  if (response.isUninitialized || response.isFetching || response.isLoading)
    return <ThreadsListLoader />;

  return (
    <LegendList
      estimatedItemSize={180}
      data={response.data || []}
      renderItem={({
        item: { routeId, route, id },
      }: {
        item: RouteScheduleResponse;
      }) => <RouteItem id={routeId} scheduleId={id} routeName={route?.name} />}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={
        <ListEmptyComponent message={Strings.NO_ROUTES_FOUND} />
      }
      recycleItems
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

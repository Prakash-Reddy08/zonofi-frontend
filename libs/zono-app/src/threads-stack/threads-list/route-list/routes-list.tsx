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
import { Divider } from 'react-native-paper';
import { RouteItem } from './route-item';
import { globalStyles } from '../../../styles';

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

  return (
    <LegendList
      data={response.data || []}
      renderItem={({
        item: { routeId, route },
      }: {
        item: RouteScheduleResponse;
      }) => <RouteItem id={routeId} routeName={route?.name} />}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={() => (
        <Divider style={[globalStyles.divider, { marginLeft: 65 }]} />
      )}
      recycleItems
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

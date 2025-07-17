import { RouteProp, useRoute } from '@react-navigation/native';
import { ThreadsStackParamList } from '../../../navigation';
import React, { useCallback, useEffect, useState } from 'react';
import { RefreshControl } from 'react-native';
import {
  CustomerGroupMember,
  getWorkspaceId,
  useAppSelector,
  useLazyGetGroupMembersQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { uniqBy } from 'lodash';
import { LegendList } from '@legendapp/list';
import { CustomerItem } from './customer-item';
import { Divider } from 'react-native-paper';
import { globalStyles } from '../../../styles';
import { ThreadsListLoader } from '../list-common/threads-list-loader';

interface RouteCustomersListProps {
  onActiveCheckIn?: () => void;
}

export const RouteCustomersList: React.FC<RouteCustomersListProps> = ({
  onActiveCheckIn,
}) => {
  const { params } =
    useRoute<RouteProp<ThreadsStackParamList, 'RouteCustomersScreen'>>();
  const [fetchRouteMembers, routeMembersResponse] =
    useLazyGetGroupMembersQuery();
  const routeId = params?.id;
  const beatPlanScheduleRouteId = params?.scheduleId;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [customers, setCustomers] = useState<CustomerGroupMember[]>([]);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const { config, nextPage, pageNo, paginate, resetPageNo, stopPagination } =
    usePagination();

  const getData = () => {
    if (routeId) {
      fetchRouteMembers({
        groupId: routeId,
        sellerWorkspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 40,
      });
    }
  };

  const parseData = useCallback(() => {
    const customerGroupMembers =
      routeMembersResponse?.data?.customerGroupMembers || [];
    setCustomers((prevData) => {
      const mergedData =
        pageNo === 1
          ? customerGroupMembers
          : [...prevData, ...customerGroupMembers];
      if (mergedData.length === routeMembersResponse?.data?.totalCount)
        stopPagination();
      return uniqBy(mergedData, 'customerId');
    });
  }, [routeMembersResponse?.data]);

  useEffect(() => {
    paginate(
      routeMembersResponse,
      routeMembersResponse?.data?.customerGroupMembers || [],
      parseData
    );
  }, [routeMembersResponse]);

  useEffect(() => {
    getData();
  }, [pageNo]);

  const onEndReached = () => {
    if (config.paginatedLoading) {
      nextPage();
    }
  };

  useEffect(() => {
    resetPageNo();
  }, [refreshing]);

  const renderCustomerItem = ({
    item: { companyName, name, phone, customerId },
  }: {
    item: CustomerGroupMember;
  }) => (
    <CustomerItem
      varient={'customer'}
      customerId={customerId}
      customerName={name}
      companyName={companyName}
      mobile={phone}
      onActiveCheckIn={onActiveCheckIn}
      beatPlanScheduleRouteId={beatPlanScheduleRouteId}
      fromRoutes={true}
    />
  );

  if (
    (routeMembersResponse.isFetching || routeMembersResponse.isLoading) &&
    pageNo === 1
  )
    return <ThreadsListLoader />;

  return (
    <LegendList
      data={customers || []}
      renderItem={renderCustomerItem}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={() => (
        <Divider style={[globalStyles.divider, { marginLeft: 65 }]} />
      )}
      recycleItems
      onEndReached={onEndReached}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

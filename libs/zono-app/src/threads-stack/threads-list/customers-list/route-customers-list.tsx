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
import { isEmpty, uniqBy } from 'lodash';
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
        pageNo: 1,
        pageSize: 40,
      });
    }
  };

  useEffect(() => {
    paginate(
      routeMembersResponse,
      routeMembersResponse?.data?.customerGroupMembers || [],
      () => {}
    );
  }, [routeMembersResponse]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      routeMembersResponse?.data?.customerGroupMembers
    ) {
      const customers = routeMembersResponse?.data?.customerGroupMembers;
      if (isEmpty(customers)) stopPagination();
      setCustomers((prevData) => {
        const mergedOrders =
          pageNo === 1 ? customers : [...prevData, ...customers];
        return uniqBy(mergedOrders, 'id');
      });
    }
  }, [routeMembersResponse, config]);

  useEffect(() => {
    getData();
  }, [pageNo]);

  const onEndReached = () => {
    nextPage();
  };

  useEffect(() => {
    resetPageNo();
    return () => {
      resetPageNo();
    };
  }, [refreshing]);

  const renderCustomerItem = ({
    item: { companyName, name, phone, id },
  }: {
    item: CustomerGroupMember;
  }) => (
    <CustomerItem
      varient={'customer'}
      customerId={id}
      customerName={name}
      companyName={companyName}
      mobile={phone}
      onActiveCheckIn={onActiveCheckIn}
      beatPlanScheduleRouteId={routeId}
    />
  );

  if (routeMembersResponse.isFetching || routeMembersResponse.isLoading)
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

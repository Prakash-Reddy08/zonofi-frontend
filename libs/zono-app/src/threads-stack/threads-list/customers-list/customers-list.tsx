import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native';
import {
  ChannelDetails,
  CustomerScheduleData,
  getMobileAppliedFilterByScreen,
  getUserData,
  getWorkspaceId,
  MobileSiftScreen,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetCustomerScheduleQuery,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CustomerItem } from './customer-item';
import { LegendList } from '@legendapp/list';
import { useGetThreadsList } from '../../../hooks';
import { ChannelCustomType, getCustomerTagList } from '@zonofi/chats-common';
import { RefreshControl } from 'react-native';
import { BottomNavigationStackParamList } from '../../../navigation';
import { ItemSeparator } from '../list-common/item-separator';
import { ThreadsListLoader } from '../list-common/threads-list-loader';
import { ListEmptyComponent } from '../list-common/list-empty-component';
import { FooterLoader } from '../list-common/footer-loader';
import { isEmpty, isUndefined, uniqBy } from 'lodash';
import { usePagination } from '../../../helpers';

interface CustomersListProps {
  onActiveCheckIn?: () => void;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  onActiveCheckIn,
}) => {
  const { params } =
    useRoute<RouteProp<BottomNavigationStackParamList, 'ThreadsScreen'>>();

  const loggedInUser = useGetLoggedInUserType();
  const [fetchCustomerSchedule, customerScheduleResponse] =
    useLazyGetCustomerScheduleQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CUSTOMER_THREADS)
  );
  const [customers, setCustomers] = useState<CustomerScheduleData[]>([]);

  const { config, nextPage, pageNo, paginate, resetPageNo, stopPagination } =
    usePagination();

  const isSalesList = useMemo(
    () => loggedInUser === 'sales' && !isUndefined(teamMemberId),
    [teamMemberId, loggedInUser]
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const { fetchThreadsList, isLoadingThreads, threads, isFilterApplied } =
    useGetThreadsList({
      screen: MobileSiftScreen.CUSTOMER_THREADS,
    });

  const getData = ({ refresh }: { refresh?: boolean }) => {
    if (isSalesList) {
      fetchCustomerSchedule({
        sellerWorkspaceId: workspaceId,
        teamMemberId: teamMemberId || '',
        pageNo: pageNo,
        pageSize: 20,
      });
    } else {
      fetchThreadsList({ type: ChannelCustomType.CustomerThread, refresh });
    }
  };

  useFocusEffect(
    useCallback(() => {
      getData({ refresh: true });
    }, [isFilterApplied, appliedFilters, pageNo])
  );

  useEffect(() => {
    if (refreshing || params?.refetch) {
      if (isSalesList) resetPageNo();
      getData({ refresh: true });
    }
  }, [refreshing, params?.refetch]);

  const parseData = useCallback(() => {
    const customerGroupMembers = customerScheduleResponse?.data?.data || [];
    setCustomers((prevData) => {
      const mergedData =
        pageNo === 1
          ? customerGroupMembers
          : [...prevData, ...customerGroupMembers];
      if (!customerScheduleResponse?.data?.pagination?.hasNextPage)
        stopPagination();
      return uniqBy(mergedData, 'id');
    });
  }, [customerScheduleResponse?.data]);

  const onEndReached = () => {
    if (isSalesList) {
      if (
        customerScheduleResponse.data?.pagination &&
        !isEmpty(customerScheduleResponse.data?.pagination)
      ) {
        const pagination = customerScheduleResponse.data?.pagination;
        if (pagination.hasNextPage) nextPage();
        else stopPagination();
      }
    } else if (threads.length !== 0) {
      getData({ refresh: false });
    }
  };

  useEffect(() => {
    paginate(
      customerScheduleResponse,
      customerScheduleResponse?.data?.data || [],
      parseData
    );
  }, [customerScheduleResponse]);

  const renderCustomerItem = ({
    item: {
      companyName,
      isActive,
      name,
      phone,
      physicalAddress,
      id,
      beatPlanScheduleCustomerId,
      beatPlanScheduleRouteId,
      activity,
    },
  }: {
    item: CustomerScheduleData;
  }) => (
    <CustomerItem
      varient={'thread'}
      channelId={activity?.id}
      customerId={id}
      customerName={name}
      companyName={companyName}
      isActive={isActive}
      mobile={phone}
      address={physicalAddress}
      onActiveCheckIn={onActiveCheckIn}
      beatPlanScheduleCustomerId={beatPlanScheduleCustomerId}
      beatPlanScheduleRouteId={beatPlanScheduleRouteId}
      latestMessage={activity?.latestMessage}
      threadTags={getCustomerTagList(activity?.tags || [])}
      latestMessageTimeToken={activity?.latestMessageTimeToken}
    />
  );

  const renderThreadItem = ({
    item: {
      isLockedCustomer,
      channelName,
      id,
      customerId,
      latestMessage,
      threadTags,
      latestMessageTimeToken,
    },
  }: {
    item: ChannelDetails;
  }) => (
    <CustomerItem
      varient={'thread'}
      channelId={id}
      customerId={customerId || ''}
      companyName={channelName || ''}
      isActive={!isLockedCustomer}
      latestMessage={latestMessage}
      threadTags={threadTags}
      latestMessageTimeToken={latestMessageTimeToken}
    />
  );

  if (
    isSalesList
      ? pageNo === 1 &&
        (customerScheduleResponse.isUninitialized ||
          customerScheduleResponse.isFetching ||
          customerScheduleResponse.isLoading)
      : threads.length === 0 && isLoadingThreads
  )
    return <ThreadsListLoader />;

  if (isSalesList)
    return (
      <LegendList
        data={customers}
        estimatedItemSize={180}
        renderItem={renderCustomerItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={<ListEmptyComponent />}
        recycleItems
        onEndReachedThreshold={0.5}
        onEndReached={onEndReached}
        ListFooterComponent={
          <FooterLoader isLoading={config.paginatedLoading} />
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    );

  return (
    <LegendList
      data={threads || []}
      estimatedItemSize={180}
      renderItem={renderThreadItem}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={<ListEmptyComponent />}
      recycleItems
      onEndReachedThreshold={0.5}
      onEndReached={onEndReached}
      ListFooterComponent={<FooterLoader isLoading={isLoadingThreads} />}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

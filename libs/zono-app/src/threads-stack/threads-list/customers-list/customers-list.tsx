import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native';
import {
  ChannelDetails,
  CustomerScheduleResponse,
  getMobileAppliedFilterByScreen,
  getUserData,
  getWorkspaceId,
  MobileSiftScreen,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetCustomerScheduleQuery,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useState } from 'react';
import { CustomerItem } from './customer-item';
import { LegendList } from '@legendapp/list';
import { useGetThreadsList } from '../../../hooks';
import { ChannelCustomType } from '@zonofi/chats-common';
import { RefreshControl } from 'react-native';
import { BottomNavigationStackParamList } from '../../../navigation';
import { ItemSeparator } from '../list-common/item-separator';
import { ThreadsListLoader } from '../list-common/threads-list-loader';
import { ListEmptyComponent } from '../list-common/list-empty-component';
import { FooterLoader } from '../list-common/footer-loader';

interface CustomersListProps {
  onActiveCheckIn?: () => void;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  onActiveCheckIn,
}) => {
  const { params } =
    useRoute<RouteProp<BottomNavigationStackParamList, 'ThreadsScreen'>>();

  const loggedInUser = useGetLoggedInUserType();
  const isSales = loggedInUser === 'sales';
  const [fetchCustomerSchedule, customerScheduleResponse] =
    useLazyGetCustomerScheduleQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CUSTOMER_THREADS)
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const { fetchThreadsList, isLoadingThreads, threads, isFilterApplied } =
    useGetThreadsList({
      screen: MobileSiftScreen.CUSTOMER_THREADS,
    });

  const getData = ({ refresh }: { refresh: boolean }) => {
    if (isSales) {
      if (teamMemberId) {
        fetchCustomerSchedule({ sellerWorkspaceId: workspaceId, teamMemberId });
      }
    } else {
      fetchThreadsList({ type: ChannelCustomType.CustomerThread, refresh });
    }
  };

  useFocusEffect(
    useCallback(() => {
      getData({ refresh: true });
    }, [isFilterApplied, appliedFilters])
  );

  useEffect(() => {
    if (refreshing || params?.refetch) {
      getData({ refresh: true });
    }
  }, [refreshing, params?.refetch]);

  const onEndReached = () => {
    if (!isSales && threads.length !== 0) {
      getData({ refresh: false });
    }
  };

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
    },
  }: {
    item: CustomerScheduleResponse;
  }) => (
    <CustomerItem
      varient={'customer'}
      customerId={id}
      customerName={name}
      companyName={companyName}
      isActive={isActive}
      mobile={phone}
      address={physicalAddress?.address1}
      onActiveCheckIn={onActiveCheckIn}
      beatPlanScheduleCustomerId={beatPlanScheduleCustomerId}
      beatPlanScheduleRouteId={beatPlanScheduleRouteId}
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
    isSales
      ? customerScheduleResponse.isUninitialized ||
        customerScheduleResponse.isFetching ||
        customerScheduleResponse.isLoading
      : threads.length === 0 && isLoadingThreads
  )
    return <ThreadsListLoader />;

  if (isSales)
    return (
      <LegendList
        data={customerScheduleResponse.data?.data || []}
        estimatedItemSize={180}
        renderItem={renderCustomerItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={<ListEmptyComponent />}
        recycleItems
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

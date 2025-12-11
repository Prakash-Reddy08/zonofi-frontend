import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native';
import {
  ChannelDetails,
  getMobileAppliedFilterByScreen,
  getUserData,
  MobileSiftScreen,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
import { isUndefined } from 'lodash';
import { useGetSalesCustomers } from './get-sales-customers';

interface CustomersListProps {
  onActiveCheckIn?: () => void;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  onActiveCheckIn,
}) => {
  const { params } =
    useRoute<RouteProp<BottomNavigationStackParamList, 'ThreadsScreen'>>();

  const loggedInUser = useGetLoggedInUserType();
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CUSTOMER_THREADS)
  );

  const isSalesList = useMemo(
    () => loggedInUser === 'sales' && !isUndefined(teamMemberId),
    [teamMemberId, loggedInUser]
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const {
    customers,
    fetchSalesCustomer,
    onSaleListEnd,
    isSalesCustomerLoading,
    pageNo,
    isPageLoading,
  } = useGetSalesCustomers();

  const {
    threads,
    fetchThreadsList,
    isLoadingThreads,
    isFilterApplied,
    hasMore,
  } = useGetThreadsList({
    screen: MobileSiftScreen.CUSTOMER_THREADS,
  });

  /** Initial & refresh fetch */
  const getData = useCallback(
    ({ refresh }: { refresh?: boolean }) => {
      if (isSalesList) {
        fetchSalesCustomer({ refresh });
      } else {
        fetchThreadsList({ type: ChannelCustomType.CustomerThread, refresh });
      }
    },
    [isSalesList, fetchSalesCustomer, fetchThreadsList]
  );

  useFocusEffect(
    useCallback(() => {
      getData({ refresh: true });
    }, [isFilterApplied, appliedFilters, pageNo])
  );

  useEffect(() => {
    if (refreshing || params?.refetch) {
      getData({ refresh: true });
    }
  }, [refreshing, params?.refetch]);

  /** Infinite scroll trigger */
  const onEndReached = () => {
    if (isSalesList) {
      onSaleListEnd();
    } else if (hasMore && !isLoadingThreads) {
      fetchThreadsList({ type: ChannelCustomType.CustomerThread });
    }
  };

  /** Render thread item */
  const renderThreadItem = ({ item }: { item: ChannelDetails }) => (
    <CustomerItem
      varient="thread"
      channelId={item.id}
      customerId={item.customerId || ''}
      companyName={item.channelName || ''}
      isActive={!item.isLockedCustomer}
      latestMessage={item.latestMessage}
      threadTags={item.threadTags}
      latestMessageTimeToken={item.latestMessageTimeToken}
      onActiveCheckIn={onActiveCheckIn}
    />
  );

  /** Loading & empty states */
  if (
    isSalesList
      ? pageNo === 1 && isSalesCustomerLoading
      : threads.length === 0 && isLoadingThreads
  )
    return <ThreadsListLoader />;

  if (isSalesList)
    return (
      <LegendList
        data={customers}
        estimatedItemSize={180}
        renderItem={renderThreadItem}
        keyExtractor={(item, index) => `${item.id ?? 'no-id'}-${index}`}
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={<ListEmptyComponent />}
        recycleItems
        onEndReachedThreshold={0.5}
        onEndReached={onEndReached}
        ListFooterComponent={<FooterLoader isLoading={isPageLoading} />}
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
      keyExtractor={(item, index) => `${item.id ?? 'no-id'}-${index}`}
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

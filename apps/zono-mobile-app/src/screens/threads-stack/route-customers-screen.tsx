import {
  ChannelCustomType,
  useGetChannelDetails,
  useGetPaginatedThreadsList,
} from '@zonofi/chats-common';
import {
  ChannelDetails,
  getCustomerThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  globalStyles,
  Strings,
  SVGS,
  ThreadsList,
  ThreadsScreenTabs,
  ThreadsStackNavProps,
  TopHeader,
  Text,
  ScreenWrapper,
} from '@zonofi/zono-app';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';

export const RouteCustomersScreen: React.FC<
  ThreadsStackNavProps<'RouteCustomersScreen'>
> = ({ route, navigation }) => {
  const { id: routeChannelId } = route.params;

  const { getChannelDetails, channelDetails, channelDetailsIsLoading } =
    useGetChannelDetails({});
  const { fetchChannelMetadataByCustomerIds } = useGetPaginatedThreadsList(
    ChannelCustomType.CustomerThread
  );
  const customerThreads = useAppSelector(getCustomerThreads);

  const [customerIds, setCustomerIds] = useState<string[]>([]);
  const [routeCustomers, setRouteCustomers] = useState<ChannelDetails[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getChannelDetails(routeChannelId);
  }, [routeChannelId]);

  useEffect(() => {
    setIsLoading(channelDetailsIsLoading);
  }, [channelDetailsIsLoading]);

  useEffect(() => {
    const customers = channelDetails?.customers;
    if (customers) {
      setCustomerIds(customers.map((customer) => customer.inviteId));
    }
  }, [channelDetails]);

  useEffect(() => {
    const foundCustomers = customerThreads.filter(
      (thread) => thread.customerId && customerIds.includes(thread.customerId)
    );
    if (foundCustomers.length < customerIds.length) {
      const foundCustomerIds = foundCustomers.map(
        (customer) => customer.customerId
      );
      const notFoundCustomerIds = customerIds.filter(
        (x) => !foundCustomerIds.includes(x)
      );
      fetchChannelMetadataByCustomerIds(notFoundCustomerIds);
    }
    setRouteCustomers(foundCustomers);
  }, [customerIds, customerThreads]);

  return (
    <ScreenWrapper containerStyle={[globalStyles.flex1]}>
      <TopHeader
        headerText={
          isLoading ? '...' : `${channelDetails?.channelName} ${Strings.ROUTE}`
        }
        subHeaderText={
          isLoading ? (
            '...'
          ) : routeCustomers?.length > 0 ? (
            <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
              <SVGS.CustomerGroup />
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {`${routeCustomers?.length} ${
                  routeCustomers?.length > 1
                    ? Strings.CUSTOMERS
                    : Strings.CUSTOMER
                }`}
              </Text>
            </View>
          ) : (
            ''
          )
        }
        onGoBack={() => navigation.goBack()}
        showBorderBottom={true}
      />
      <ThreadsList
        data={routeCustomers || []}
        type={ThreadsScreenTabs.Customers}
        isLoading={isLoading}
        filtersApplied={true}
        onActiveCheckIn={() => {}}
        currentTab={ThreadsScreenTabs.Routes}
      />
    </ScreenWrapper>
  );
};

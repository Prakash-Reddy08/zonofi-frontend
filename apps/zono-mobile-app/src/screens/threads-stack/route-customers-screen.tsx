import {
  ChannelCustomType,
  useGetChannelDetails,
  useGetThreads,
} from '@zonofi/chats-common';
import { ChannelDetails } from '@zonofi/seller-rtk-store';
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
  const { fetchThreads } = useGetThreads();

  const [routeCustomers, setRouteCustomers] = useState<ChannelDetails[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getChannelDetails(routeChannelId);
  }, [routeChannelId]);

  useEffect(() => {
    setIsLoading(channelDetailsIsLoading);
  }, [channelDetailsIsLoading]);

  useEffect(() => {
    fetchThreads({
      type: ChannelCustomType.CustomerThread,
      filters: { routes: [routeChannelId] },
    }).then((data) => setRouteCustomers(data));
  }, [fetchThreads, routeChannelId]);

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

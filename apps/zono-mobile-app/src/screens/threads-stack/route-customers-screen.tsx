import React, { useEffect, useState } from 'react';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { MobileSiftScreen } from '@zonofi/seller-rtk-store';
import {
  globalStyles,
  Strings,
  ThreadsList,
  ThreadsScreenTabs,
  ThreadsStackNavProps,
  TopHeader,
  ScreenWrapper,
} from '@zonofi/zono-app';

export const RouteCustomersScreen: React.FC<
  ThreadsStackNavProps<'RouteCustomersScreen'>
> = ({ route, navigation }) => {
  const { id: routeChannelId } = route.params;

  const { getChannelDetails, channelDetails, channelDetailsIsLoading } =
    useGetChannelDetails({});

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getChannelDetails(routeChannelId);
  }, [routeChannelId]);

  useEffect(() => {
    setIsLoading(channelDetailsIsLoading);
  }, [channelDetailsIsLoading]);

  return (
    <ScreenWrapper containerStyle={[globalStyles.flex1]}>
      <TopHeader
        headerText={
          isLoading ? '...' : `${channelDetails?.channelName} ${Strings.ROUTE}`
        }
        onGoBack={() => navigation.goBack()}
        showBorderBottom={true}
      />
      <ThreadsList
        type={ThreadsScreenTabs.Customers}
        onActiveCheckIn={() => {}}
        currentTab={ThreadsScreenTabs.Routes}
        screen={MobileSiftScreen.CUSTOMER_THREADS}
        routeChannelId={routeChannelId}
      />
    </ScreenWrapper>
  );
};

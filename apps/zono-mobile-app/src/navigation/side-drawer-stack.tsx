import { createDrawerNavigator } from '@react-navigation/drawer';
import { useGetUnreadMessageCount } from '@zonofi/pubnub-common';
import {
  dispatch,
  getUserData,
  getWorkspaceId,
  store,
  updateUnreadMessageCount,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  InviteUserType,
  MainSideDrawer,
  ZONOAPPROUTES,
  colors,
} from '@zonofi/zono-app';
import { usePubNub } from 'pubnub-react';
import React from 'react';
import { BottomNavigationSalesRepStack } from './bottom-navigation-stack-sales-rep';
import { SideDrawerStackParamList } from './stack-param-list';
import { ZonoDistributorBottomNavigationStack } from './zono-distributor-bottom-navigation-stack';
import { usePubnubListener } from '@zonofi/chats-native';

export const SideDrawerStack: React.FC = () => {
  const Drawer = createDrawerNavigator<SideDrawerStackParamList>();
  const loggedInUserType = useGetLoggedInUserType();
  const isNotDistributor = loggedInUserType !== InviteUserType.DISTRIBUTOR;

  const pubnub = usePubNub();
  const userId = getUserData(store.getState()).id;
  const workspaceId = getWorkspaceId(store.getState());

  React.useEffect(() => {
    if (pubnub) {
      try {
        const channelGroup = `${userId}_CGD`;
        const inboundChannel = `${userId}_inbound_v1`;
        pubnub.subscribe({
          channels: [`${userId}_zonofi_alerts`, inboundChannel],
          channelGroups: [channelGroup],
          withPresence: true,
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, [pubnub, userId]);

  const { unreadMessages } = useGetUnreadMessageCount(
    isNotDistributor ? workspaceId : ''
  );

  React.useEffect(() => {
    dispatch(updateUnreadMessageCount(unreadMessages));
  }, [unreadMessages]);

  usePubnubListener();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: ACTUAL_WIDTH * 0.85,
          backgroundColor: colors['lightTheme'].white,
          borderBottomRightRadius: 16,
          borderTopRightRadius: 16,
        },
      }}
      drawerContent={(props) => <MainSideDrawer {...props} />}
    >
      {!isNotDistributor && (
        <Drawer.Screen
          name={ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK}
          component={ZonoDistributorBottomNavigationStack}
        />
      )}
      {isNotDistributor && (
        <Drawer.Screen
          name={ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP}
          component={BottomNavigationSalesRepStack}
        />
      )}
    </Drawer.Navigator>
  );
};

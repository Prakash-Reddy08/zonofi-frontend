import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  ACTUAL_WIDTH,
  InviteUserType,
  MainSideDrawer,
  ZONOAPPROUTES,
  colors,
} from '@zonofi/zono-app';
import { SideDrawerStackParamList } from './stack-param-list';
import { ZonoDistributorBottomNavigationStack } from './zono-distributor-bottom-navigation-stack';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  store,
  updateUnreadMessageCount,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { BottomNavigationSalesRepStack } from './bottom-navigation-stack-sales-rep';
import { usePubNub } from 'pubnub-react';
import React from 'react';
import {
  useGetUnreadMessageCount,
  usePubnubListener,
} from '@zonofi/pubnub-common';

export const SideDrawerStack: React.FC = () => {
  const Drawer = createDrawerNavigator<SideDrawerStackParamList>();
  const loggedInUserType = useGetLoggedInUserType();
  const isSalesOrPricipal = loggedInUserType !== InviteUserType.DISTRIBUTOR;
  
  // const isSalesRoleEnabled =
  //   getUserData(store.getState())?.inviteUserType === InviteUserType.SALES;

  const pubnub = usePubNub();
  const userId = getUserData(store.getState()).id;
  const workspaceId = getWorkspaceId(store.getState());
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;

  React.useEffect(() => {
    if (!pubnub) return;

    (pubnub as any)._config._addPnsdkSuffix(
      'chat-components',
      '__PLATFORM__/__VERSION__'
    );
  }, [pubnub]);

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
    pubnub,
    sellerWorkspaceId || workspaceId || ''
  );

  React.useEffect(() => {
    dispatch(updateUnreadMessageCount(unreadMessages));
  }, [unreadMessages]);

  usePubnubListener(pubnub);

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
      {!isSalesOrPricipal && (
        <Drawer.Screen
          name={ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK}
          component={ZonoDistributorBottomNavigationStack}
        />
      )}
      {isSalesOrPricipal && (
        <Drawer.Screen
          name={ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP}
          component={BottomNavigationSalesRepStack}
        />
      )}
    </Drawer.Navigator>
  );
};

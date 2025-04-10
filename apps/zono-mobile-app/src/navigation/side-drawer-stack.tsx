import { createDrawerNavigator } from '@react-navigation/drawer';
import { getUserChannelGroups, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  ErrorBoundary,
  SideDrawer,
  ZONOAPPROUTES,
  colors,
} from '@zonofi/zono-app';
import { usePubNub } from 'pubnub-react';
import React from 'react';
import { SideDrawerStackParamList } from '@zonofi/zono-app';
import { usePubnubListener } from '@zonofi/chats-common';
import { BottomNavigationStack } from './bottom-navigation-stack';

const Drawer = createDrawerNavigator<SideDrawerStackParamList>();

export const SideDrawerStack: React.FC = () => {
  const pubnub = usePubNub();
  const channelGroups = useAppSelector(getUserChannelGroups);

  usePubnubListener();

  React.useEffect(() => {
    if (pubnub) {
      try {
        if (channelGroups.length !== 0) {
          pubnub.subscribe({
            channelGroups: channelGroups,
          });
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [channelGroups]);

  return (
    <ErrorBoundary>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false,
          drawerStyle: {
            width: ACTUAL_WIDTH * 0.85,
            backgroundColor: colors['lightTheme'].white,
            borderBottomRightRadius: 16,
            borderTopRightRadius: 16,
            borderRightWidth: 6,
            borderRightColor: colors['lightTheme'].teal,
          },
        }}
        drawerContent={(props) => <SideDrawer {...props} />}
      >
        <Drawer.Screen
          name={ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK}
          component={BottomNavigationStack}
        />
      </Drawer.Navigator>
    </ErrorBoundary>
  );
};

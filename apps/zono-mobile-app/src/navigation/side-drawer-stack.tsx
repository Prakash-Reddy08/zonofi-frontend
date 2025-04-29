import React from 'react';
import { Platform } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { getUserChannelGroups, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  ErrorBoundary,
  SideDrawer,
  ZONOAPPROUTES,
  colors,
  SideDrawerStackParamList,
} from '@zonofi/zono-app';
import { usePubNub } from 'pubnub-react';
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
  }, [channelGroups, pubnub]);

  return (
    <ErrorBoundary>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false,
          drawerStyle: {
            width: ACTUAL_WIDTH * 0.8,
            backgroundColor: colors['lightTheme'].white,
            borderRightWidth: 6,
            borderRightColor: colors['lightTheme'].teal,
            overflow: 'hidden',
            ...Platform.select({
              ios: {
                borderRadius: 16,
                borderTopRightRadius: 16,
                borderBottomRightRadius: 16,
              },
              android: {
                borderBottomRightRadius: 16,
                borderTopRightRadius: 16,
              },
            }),
          },
          drawerType: 'slide',
          overlayColor: 'transparent',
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

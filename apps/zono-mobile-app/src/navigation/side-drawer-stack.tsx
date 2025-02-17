import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  getUserChannelGroups,
  getUserId,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  LanguageSelectionModal,
  SideDrawer,
  ZONOAPPROUTES,
  colors,
} from '@zonofi/zono-app';
import { usePubNub } from 'pubnub-react';
import React, { useRef } from 'react';
import { SideDrawerStackParamList } from '@zonofi/zono-app';
import { usePubnubListener } from '@zonofi/chats-common';
import { BottomNavigationStack } from './bottom-navigation-stack';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const Drawer = createDrawerNavigator<SideDrawerStackParamList>();

export const SideDrawerStack: React.FC = () => {
  const pubnub = usePubNub();
  const userId = getUserId(store.getState());
  const channelGroups = useAppSelector(getUserChannelGroups);
  const ref = useRef<BottomSheetModal>(null);

  usePubnubListener();

  React.useEffect(() => {
    if (pubnub) {
      try {
        const inboundChannel = `${userId}_inbound_v1`;
        pubnub.subscribe({
          channels: [`${userId}_zonofi_alerts`, inboundChannel],
          channelGroups: channelGroups,
          withPresence: true,
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, [pubnub, userId]);

  return (
    <>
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
        drawerContent={(props) => (
          <SideDrawer
            {...props}
            onLanguageSelectionPress={() => ref.current?.present()}
          />
        )}
      >
        <Drawer.Screen
          name={ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK}
          component={BottomNavigationStack}
        />
      </Drawer.Navigator>
      <LanguageSelectionModal ref={ref} />
    </>
  );
};

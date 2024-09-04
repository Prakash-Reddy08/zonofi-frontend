import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  ChannelTypeEnum,
  dispatch,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  store,
  updateUnreadMessageCount,
  upsertChannel,
  useGetLoggedInUserType,
  ChannelMetadata,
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
import {
  usePubnubListener,
  useGetUnreadMessageCount,
  useGetAllChannelsMetaData,
} from '@zonofi/chats-common';

export const SideDrawerStack: React.FC = () => {
  const Drawer = createDrawerNavigator<SideDrawerStackParamList>();
  const loggedInUserType = useGetLoggedInUserType();
  const isDistributor = loggedInUserType === InviteUserType.DISTRIBUTOR;

  const pubnub = usePubNub();
  const userId = getUserData(store.getState()).id;
  const workspace = getWorkspace(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  const principalWorkspaceIds =
    workspace.principal?.map((x) => x.principalWorkspaceId) || [];

  usePubnubListener();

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
    !isDistributor ? workspaceId : ''
  );
  const { channelMetadata } = useGetAllChannelsMetaData(
    isDistributor ? principalWorkspaceIds : workspaceId
  );

  React.useEffect(() => {
    dispatch(updateUnreadMessageCount(unreadMessages));
  }, [unreadMessages]);

  React.useEffect(() => {
    if (!isDistributor) {
      dispatch(upsertChannel(channelMetadata));
    } else {
      const updatedChannelMetaData: Record<string, ChannelMetadata> = {};
      for (const channel in channelMetadata) {
        const currentChannel = channelMetadata[channel];
        if (currentChannel.type === ChannelTypeEnum.CUSTOMERTHREAD) {
          const principal = workspace?.principal?.find(
            (x) => x.principalWorkspaceId === currentChannel.sellerWorkspaceId
          );
          currentChannel.channelName =
            principal?.spaceName || currentChannel.channelName;
          currentChannel.profilePic = principal?.profilePic;
        }
        updatedChannelMetaData[channel] = currentChannel;
      }
      dispatch(upsertChannel(updatedChannelMetaData));
    }
  }, [channelMetadata]);

  return (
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
      drawerContent={(props) => <MainSideDrawer {...props} />}
    >
      {isDistributor ? (
        <Drawer.Screen
          name={ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK}
          component={ZonoDistributorBottomNavigationStack}
        />
      ) : (
        <Drawer.Screen
          name={ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP}
          component={BottomNavigationSalesRepStack}
        />
      )}
    </Drawer.Navigator>
  );
};

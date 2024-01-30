import React, { Suspense, useEffect } from 'react';
import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import {
  NavigationService,
  useGetConnectedPOD,
} from '@zonofi/seller-utilities';

import moment from 'moment-timezone';
import {
  dispatch,
  getUserData,
  getWorkspace,
  updateUnreadMessageCount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetUnreadMessageCount } from '@zonofi/shared';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';

function Routes() {
  const workspaceData = useAppSelector(getWorkspace);
  const navigatorRef = React.useRef();
  const connectedPOD = useGetConnectedPOD();

  const AppNavigator = React.lazy(() => import('../navigator/app-navigator'));
  const AppNavigatorOld = React.lazy(
    () => import('../navigator/app-navigator-old')
  );

  useReduxDevToolsExtension(navigatorRef);

  useEffect(() => {
    NavigationService.setTopLevelNavigator(navigatorRef);
  }, []);

  useEffect(() => {
    if (workspaceData?.timeZone) {
      moment.tz.setDefault(workspaceData.timeZone);
    }
  }, [workspaceData?.id]);

  // const userId = useAppSelector(getUserData).id;
  // const [pubnub, setPubnub] = React.useState<PubNub | null>(null);

  // Effect to initialize PubNub when userId becomes available
  // React.useEffect(() => {
  //   if (userId) {
  //     const newPubnub = new PubNub({
  //       publishKey: 'pub-c-03b2a2d2-188f-4eaf-8871-fd9a5c969e3b',
  //       subscribeKey: 'sub-c-b591f5ea-228c-11eb-bca3-12c13681665f',
  //       userId: userId,
  //     });
  //     setPubnub(newPubnub);
  //   }
  // }, [userId]);

  // const { unreadMessages } = useGetUnreadMessageCount(pubnub);

  // useEffect(() => {
  //   dispatch(updateUnreadMessageCount(unreadMessages));
  // }, [unreadMessages]);

  // React.useEffect(() => {
  //   if (pubnub) {
  //     try {
  //       const channelGroup = `${userId}_CGD`;
  //       const inboundChannel = `${userId}_inbound_v1`;
  //       pubnub.subscribe({
  //         channels: [`${userId}_zonofi_alerts`, inboundChannel],
  //         channelGroups: [channelGroup],
  //         withPresence: true,
  //       });
  //     } catch (e) {
  //       console.error(e);
  //     }
  //   }
  // }, [pubnub, userId]);

  return (
  // return pubnub ? (
  //   <PubNubProvider client={pubnub}>
  //     <Suspense fallback={<div>Loading...</div>}>
  //       {connectedPOD.pod === 'pharmConnect' ? (
  //         <AppNavigator />
  //       ) : (
  //         <AppNavigatorOld />
  //       )}
  //     </Suspense>
  //   </PubNubProvider>
  // ) : (
    <Suspense fallback={<div>Loading...</div>}>
      {connectedPOD.pod === 'pharmConnect' ? (
        <AppNavigator />
      ) : (
        <AppNavigatorOld />
      )}
    </Suspense>
  );
}

export default Routes;

import React from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import {
  dispatch,
  getUserData,
  persistor,
  updateUnreadMessageCount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { AppNavigator } from './navigation/app-navigator';
import { PubNubProvider, usePubNub } from 'pubnub-react';
import PubNub from 'pubnub';
import { useGetUnreadMessageCount } from '@zonofi/shared';

function App(): JSX.Element {
  const userId = useAppSelector(getUserData).id;
  const [pubnub, setPubnub] = React.useState<PubNub | null>(null);

  // Effect to initialize PubNub when userId becomes available
  // React.useEffect(() => {
  //   if (userId) {
  const newPubnub = new PubNub({
    publishKey: 'pub-c-03b2a2d2-188f-4eaf-8871-fd9a5c969e3b',
    subscribeKey: 'sub-c-b591f5ea-228c-11eb-bca3-12c13681665f',
    userId: userId,
  });
  //     setPubnub(newPubnub);
  //   }
  // }, [userId]);

  const { unreadMessages } = useGetUnreadMessageCount(pubnub);

  React.useEffect(() => {
    dispatch(updateUnreadMessageCount(unreadMessages));
  }, [unreadMessages]);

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

  return (
    <PubNubProvider client={newPubnub}>
      <PersistGate loading={null} persistor={persistor}>
        <AppNavigator />
      </PersistGate>
    </PubNubProvider>
  );
}

export default App;

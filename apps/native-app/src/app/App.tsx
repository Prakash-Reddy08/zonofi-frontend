import React from 'react';
import { Provider } from 'react-redux';
import PubNub, { generateUUID } from 'pubnub';
import messaging from '@react-native-firebase/messaging';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import { store, persistor } from '@zonofi/store';
import notifee from '@notifee/react-native';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PNGS, SVGS } from '@zonofi/design-system';
import { Alert } from 'react-native';

const pubnub = new PubNub({
  publishKey: 'pub-c-adcaf030-d82b-4c08-aeed-533ad31f2eb6',
  subscribeKey: 'sub-c-d5bdba18-b415-11ec-8a86-d29fac035801',
  uuid: 'Client-c3dp1',
});

const onDisplayNotification = async (title: string, body: string) => {
  // Create a channel
  const channelId = await notifee.createChannel({
    id: 'wfiwje09jew0k',
    name: 'Zonofi',
  });

  // Display a notification
  await notifee.displayNotification({
    title: title,
    body: body,
    android: {
      channelId,
      largeIcon: 'https://iconape.com/wp-content/png_logo_vector/coins-2.png',
    },
  });
};

const onAppLoad = async () => {
  const token = await messaging().getToken();
  console.log(token, 'TOKEN');
  if (token) {
    pubnub.push.addChannels({
      channels: ['Channel-ajtr8ywxg'],
      device: token,
      pushGateway: 'gcm',
    });

    pubnub.subscribe({
      channels: ['Channel-ajtr8ywxg'],
      withPresence: true,
    });

    pubnub.addListener({
      status: (status) => {
        console.log(status.subscribedChannels, status);
      },
      message: (message) => {
        console.log(message, 'MESS');
        // export interface Alert {
        //   userId: string;
        //   workspaceId: string;
        //   transaction_id: string;
        //   mobile: string;
        //   entity: string;
        //   action: string;
        //   data: amountData;
        // }
        if (message.message) {
          console.log(message.message, 'WEOEFIWOIN');

          onDisplayNotification(
            message.message.userId,
            message.message.transaction_id
          );
        }
      },
    });
  }
};

const App = () => {
  React.useEffect(() => {
    const alert = messaging().onMessage(async (remoteMessage) => {
      console.log(remoteMessage, 'REMOOOOOOO');
      Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
    });

    return alert;
  }, []);

  React.useEffect(() => {
    onAppLoad();
    console.log('HEWLLO');
  }, []);
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <BottomSheetModalProvider>
            <RootNavigator />
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </PersistGate>
    </Provider>
  );
};

export default App;

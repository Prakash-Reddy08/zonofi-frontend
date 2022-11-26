import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { colors, isWeb } from '@zonofi/shared';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ToastComponent } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import { PubNubProvider } from 'pubnub-react';
import PubNub from 'pubnub';
import { ZonoDarkTheme } from './themes';
import EStyleSheet from 'react-native-extended-stylesheet';
import notifee from '@notifee/react-native';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import { Button, Dimensions } from 'react-native';

const entireScreenWidth = Dimensions.get('window').width;
const rem = !isWeb() ? entireScreenWidth / 411 : 1;
EStyleSheet.build({
  $rem: rem,
});

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.black.color,
  },
};

const pubNubClient = new PubNub({
  publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
  subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
  secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
  uuid: _.uniqueId(),
});

const App = () => {
  const onMessageReceived = async (
    message: FirebaseMessagingTypes.RemoteMessage
  ) => {
    console.log(message, 'MESSSS');
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });

    // Display a notification
    await notifee.displayNotification({
      title: message.notification.title,
      body: message.notification.body,
      android: {
        channelId: channelId,
        pressAction: {
          id: 'default',
        },
      },
    });
  };

  async function bootstrap() {
    await messaging().registerDeviceForRemoteMessages();

    // Get the token
    const token = await messaging().getToken();
    console.log(
      token,
      'TOKEN123',
      token ===
        'f-ikHEo0Tti1KhKlsxNFI6:APA91bEDzgZqqcH4We-hrg2nZLsfst0V3n_7Hn_avqZO2VVscUTNkHl7uEP1YX8ajmpQ0yEyV6mt1yBRa6cB5kpTIswAxatJt3u0N88aeDTVmza3SpfPaC55nTecgWsnKkdCncbIG_Xm'
    );
    const initialNotification = await notifee.getInitialNotification();

    if (initialNotification) {
      console.log(
        'Notification caused application to open',
        initialNotification.notification
      );
      console.log(
        'Press action used to open the app',
        initialNotification.pressAction
      );
    }
  }

  React.useEffect(() => {
    const unsubscribe = messaging().onMessage(onMessageReceived);
    bootstrap()
      .then(() => {
        console.log('APP OPENEED');
      })
      .catch(console.error);
    return () => {
      unsubscribe();
    };
  }, []);
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <BottomSheetModalProvider>
            <ThemeProvider theme={ZonoDarkTheme}>
              <PubNubProvider client={pubNubClient}>
                <RootNavigator />
              </PubNubProvider>
            </ThemeProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </PersistGate>
      {/* <Button title="PRESS" onPress={onMessageReceived} /> */}
      <ToastComponent />
    </Provider>
  );
};

export default App;

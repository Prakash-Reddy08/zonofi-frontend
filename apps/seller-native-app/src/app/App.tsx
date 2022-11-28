import React from 'react';
import { Provider, useDispatch } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import {
  getFCMToken,
  persistor,
  store,
  storeFCMToken,
} from '@zonofi/seller-rtk-store';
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
import notifee, { AndroidColor, EventType } from '@notifee/react-native';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import { Button, Dimensions } from 'react-native';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import { useNavigationContainerRef } from '@react-navigation/native';
import {
  navigationRef,
  SELLER_NATIVE_APP_ROUTES,
} from '@zonofi/zono-money-helpers';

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
  //SUBSCRIBE TO FIREBASE
  const onMessageReceived = async (
    message: FirebaseMessagingTypes.RemoteMessage
  ) => {
    console.log(JSON.stringify(message), 'notification onMessageRecieved');
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });
    // Display a notification
    await notifee.displayNotification({
      title: message.notification.title,
      body: message.notification.body,
      data: message.data,
      android: {
        color: AndroidColor.PURPLE,
        channelId: channelId,
        pressAction: {
          id: 'default',
        },
      },
    });
  };

  React.useEffect(() => {
    const unsubscribe = messaging().onMessage(onMessageReceived);
    return () => {
      unsubscribe();
    };
  }, []);

  //FOREGROUND EVENT
  //WHEN APP OPEN ->
  React.useEffect(() => {
    const t = notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.DISMISSED:
          console.log('User dismissed notification', detail.notification);
          break;
        case EventType.PRESS:
          const ready = navigationRef.isReady();
          console.log(
            ready,
            JSON.stringify(detail),
            type,
            'channelId',
            JSON.parse(detail.notification.data?.params).channelId,
            'notification FOREGROUND EVENT PRESS'
          );
          ready
            ? navigationRef.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
                screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
                params: {
                  channelId: JSON.parse(detail.notification.data?.params)
                    .channelId,
                },
              })
            : null;
        case EventType.ACTION_PRESS:
          console.log(
            JSON.stringify(detail),
            type,
            'channelId',
            JSON.parse(detail.notification.data?.params).channelId,
            'notification FOREGROUND EVENT'
          );
          navigationRef.isReady()
            ? navigationRef.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
                screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
                params: {
                  channelId: JSON.parse(detail.notification.data?.params)
                    .channelId,
                },
              })
            : null;
          break;
      }
    });

    return () => {
      t();
    };
  }, []);

  //APP OPEN EVENT -
  async function bootstrap() {
    const initialNotification = await notifee.getInitialNotification();

    console.log(initialNotification, 'notification INTIAL EVENT');

    if (initialNotification) {
      console.log(
        'notification INTIAL EVENT 1',
        initialNotification.notification
      );
      console.log(
        'notification INTIAL EVENT 2',
        initialNotification.pressAction
      );
    } else {
      console.log('notification INTIAL EVENT 3', initialNotification);
    }
  }

  React.useEffect(() => {
    bootstrap()
      .then(() => {
        console.log('initialNotification opened');
      })
      .catch(console.error);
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

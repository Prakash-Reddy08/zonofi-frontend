import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { colors, isWeb } from '@zonofi/shared';
import { ToastComponent } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import { PubNubProvider } from 'pubnub-react';
import PubNub from 'pubnub';
import { ZonoDarkTheme } from './themes';
import EStyleSheet from 'react-native-extended-stylesheet';
import messaging from '@react-native-firebase/messaging';
import { Dimensions } from 'react-native';
import {
  notificationForegroundEvent,
  notificationAppOpenedListener,
  displayNotifications,
} from '@zonofi/seller-utilities';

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
  React.useEffect(() => {
    const unsubscribe = messaging().onMessage((message) => {
      console.log(message, 'ISITLISTENING');
      return displayNotifications(message);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  //FOREGROUND EVENT
  //WHEN APP OPEN ->
  React.useEffect(() => {
    const unsubscribe = notificationForegroundEvent();
    return () => {
      unsubscribe();
    };
  }, []);

  React.useEffect(() => {
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        notificationAppOpenedListener(remoteMessage);
      });
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <ThemeProvider theme={ZonoDarkTheme}>
            <PubNubProvider client={pubNubClient}>
              <RootNavigator />
            </PubNubProvider>
          </ThemeProvider>
        </GestureHandlerRootView>
      </PersistGate>
      <ToastComponent />
    </Provider>
  );
};

export default App;

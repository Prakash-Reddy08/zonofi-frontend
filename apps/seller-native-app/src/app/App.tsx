import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { colors } from '@zonofi/shared';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ToastComponent } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import { PubNubProvider } from 'pubnub-react';
import PubNub from 'pubnub';
import notifee from '@notifee/react-native';
import { Button } from 'react-native';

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

async function onDisplayNotification() {
  // Request permissions (required for iOS)
  await notifee.requestPermission();

  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
  });

  // Display a notification
  await notifee.displayNotification({
    title: 'Notification Title',
    body: 'Main body content of the notification',
    android: {
      channelId,
      // optional, defaults to 'ic_launcher'.
      // pressAction is needed if you want the notification to open the app when pressed
      pressAction: {
        id: 'default',
      },
    },
  });
}

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <BottomSheetModalProvider>
            <ThemeProvider theme={theme}>
              <PubNubProvider client={pubNubClient}>
                <RootNavigator />
              </PubNubProvider>
            </ThemeProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </PersistGate>
      <Button
        title="Display Notification"
        onPress={() => onDisplayNotification()}
      />

      {/* <ToastComponent /> */}
    </Provider>
  );
};

export default App;

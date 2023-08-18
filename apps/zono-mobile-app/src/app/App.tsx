import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
// import { persistor, store } from '@zonofi/seller-rtk-store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider as ThemeProvider } from 'react-native-paper';
// import { ToastComponent } from '@zonofi/seller-design-system';
// import { getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { store } from '@zonofi/seller-rtk-store';
// import { PubNubProvider } from 'pubnub-react';
// import PubNub from 'pubnub';
// import messaging from '@react-native-firebase/messaging';
// import { NativeModules } from 'react-native';
// import {
//   notificationForegroundEvent,
//   notificationAppOpenedListener,
//   displayNotifications,
// } from '@zonofi/seller-utilities';

// const pubNubClient = new PubNub({
//   publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
//   subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
//   secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
//   uuid: _.uniqueId(),
// });

const App = () => {
  // //SUBSCRIBE TO FIREBASE
  // React.useEffect(() => {
  //   NativeModules.InAppUpdate.checkUpdate();
  //   const unsubscribe = messaging().onMessage(displayNotifications);
  //   return () => {
  //     unsubscribe();
  //   };
  // }, []);

  // //FOREGROUND EVENT
  // //WHEN APP OPEN ->
  // React.useEffect(() => {
  //   const unsubscribe = notificationForegroundEvent();
  //   return () => {
  //     unsubscribe();
  //   };
  // }, []);

  // React.useEffect(() => {
  //   messaging()
  //     .getInitialNotification()
  //     .then((remoteMessage) => {
  //       notificationAppOpenedListener(remoteMessage);
  //     });
  // }, []);

  return (
    <Provider store={store}>
      {/* <PersistGate loading={null} persistor={persistor}> */}
      <GestureHandlerRootView style={{ flex: 1 }}>
        <BottomSheetModalProvider>
          <ThemeProvider>
            {/* <PubNubProvider client={pubNubClient}> */}
            <RootNavigator />
            {/* </PubNubProvider> */}
          </ThemeProvider>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
      {/* </PersistGate> */}
    </Provider>
  );
};

export default App;

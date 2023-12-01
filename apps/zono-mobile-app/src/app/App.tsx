import React from 'react';
import { Provider } from 'react-redux';
import { RootNavigator } from '../navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import _ from 'lodash';
import { store } from '@zonofi/seller-rtk-store';
import notifee from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import { Alert } from 'react-native';
import {
  EmitterKeys,
  TourTooltip,
  colors,
  getSvgMaskPath,
  globalStyles,
} from '@zonofi/zono-app';
import { CopilotProvider } from 'react-native-copilot';
import mitt from 'mitt';
import { Platform, View } from 'react-native';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors['lightTheme'].primary,
  },
};

async function onDisplayNotification(title: string, body: string) {
  // Request permissions (required for iOS)
  await notifee.requestPermission();

  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
  });

  // Display a notification
  await notifee.displayNotification({
    title: title,
    body: body,
    android: {
      channelId,
      smallIcon: 'ic_launcher_round', // optional, defaults to 'ic_launcher'.
      // pressAction is needed if you want the notification to open the app when pressed
      pressAction: {
        id: 'default',
      },
    },
  });
}

export const emitter = mitt();

const App = () => {
  const TooltipComponent = React.useCallback(
    () => (
      <TourTooltip
        emit={() => {
          emitter.emit(EmitterKeys.PAGECHANGED);
        }}
        onLastStepEmit={() => {
          emitter.emit(EmitterKeys.ONLASTPAGECHANGE);
        }}
      />
    ),
    []
  );
  const StepNumberComponent = React.useCallback(() => <View />, []);

  async function onAppBootstrap() {
    // Register the device with FCM
    await messaging().registerDeviceForRemoteMessages();

    const permission = await messaging().requestPermission();

    console.log(permission, 'PERMISSION');
  }

  React.useEffect(() => {
    // Register the device with FCM
    onAppBootstrap();

    messaging()
      .requestPermission()
      .then((value) => {
        console.log(value, 'VALU');
      });

    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      await onDisplayNotification(
        remoteMessage.notification.title,
        remoteMessage.notification.body
      );
    });

    return unsubscribe;
  }, []);

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={[globalStyles.flex1]}>
        <CopilotProvider
          svgMaskPath={getSvgMaskPath}
          tooltipComponent={TooltipComponent}
          stepNumberComponent={StepNumberComponent}
          tooltipStyle={globalStyles.tooltip}
          androidStatusBarVisible={Platform.OS === 'android'}
        >
          <ThemeProvider theme={theme}>
            <RootNavigator />
          </ThemeProvider>
        </CopilotProvider>
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;

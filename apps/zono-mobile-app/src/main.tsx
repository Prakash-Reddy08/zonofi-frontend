import { AppRegistry } from 'react-native';
import 'react-native-gesture-handler';
import 'react-native-get-random-values';
import App from './app/App';
import NewRelic from 'newrelic-react-native-agent';
import * as appVersion from '../package.json';
import { Platform } from 'react-native';
import { getConfigValue } from '@zonofi/common';
import Bugsnag from '@bugsnag/react-native';
import messaging from '@react-native-firebase/messaging';
import notifee, {
  AndroidCategory,
  AndroidImportance,
  AndroidVisibility,
  EventType,
} from '@notifee/react-native';
import { CallScreen } from './screens/call-screen/call-screen';

let appToken;

if (Platform.OS === 'ios') {
  appToken = '<YOUR_IOS_TOKEN>';
} else {
  appToken = getConfigValue('NEW_RELIC_ANDROID_TOKEN');
}

const agentConfiguration = {
  //Android Specific
  // Optional:Enable or disable collection of event data.
  analyticsEventEnabled: true,

  // Optional:Enable or disable crash reporting.
  crashReportingEnabled: true,

  // Optional:Enable or disable interaction tracing. Trace instrumentation still occurs, but no traces are harvested. This will disable default and custom interactions.
  interactionTracingEnabled: true,

  // Optional:Enable or disable reporting successful HTTP requests to the MobileRequest event type.
  networkRequestEnabled: true,

  // Optional:Enable or disable reporting network and HTTP request errors to the MobileRequestError event type.
  networkErrorRequestEnabled: true,

  // Optional:Enable or disable capture of HTTP response bodies for HTTP error traces, and MobileRequestError events.
  httpResponseBodyCaptureEnabled: true,

  // Optional:Enable or disable agent logging.
  loggingEnabled: true,

  // Optional:Specifies the log level. Omit this field for the default log level.
  // Options include: ERROR (least verbose), WARNING, INFO, VERBOSE, AUDIT (most verbose).
  logLevel: NewRelic.LogLevel.INFO,

  // iOS Specific
  // Optional:Enable/Disable automatic instrumentation of WebViews
  webViewInstrumentation: true,

  // Optional:Set a specific collector address for sending data. Omit this field for default address.
  // collectorAddress: "",

  // Optional:Set a specific crash collector address for sending crashes. Omit this field for default address.
  // crashCollectorAddress: ""
};

const env = getConfigValue('ENV');

if (!__DEV__) {
  try {
    NewRelic.startAgent(appToken, agentConfiguration);
    NewRelic.setJSAppVersion(appVersion.version);
    if (env === 'prod') Bugsnag.start();
  } catch (err) {
    console.error('Failed to start New Relic agent', err);
  }
}

// Register background handler
messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  console.log('Message handled in the background!', remoteMessage);

  // Create or reuse your call notification channel
  const callChannelId = await notifee.createChannel({
    id: 'calls',
    name: 'Call Notifications',
    importance: AndroidImportance.HIGH,
    vibration: true,
    sound: 'ring',
    bypassDnd: true,
  });

  if (remoteMessage.data?.type === 'call') {
    await notifee.displayNotification({
      id: 'incoming_call',
      title: 'Incoming Call',
      body: 'Someone is calling...',
      android: {
        channelId: callChannelId,
        smallIcon: 'ic_notification',
        category: AndroidCategory.CALL,
        importance: AndroidImportance.HIGH,
        visibility: AndroidVisibility.PUBLIC,
        sound: 'ring',
        vibrationPattern: [100, 500, 200, 500],
        pressAction: {
          id: 'default',
          launchActivity: 'com.zotok.CustomActivity', // make sure this activity exists
        },
        actions: [
          {
            title: 'Accept',
            pressAction: {
              id: 'accept',
              launchActivity: 'default', // launches your main React Native activity
            },
          },
          {
            title: 'Decline',
            pressAction: {
              id: 'reject',
            },
          },
        ],
        fullScreenAction: {
          id: 'default',
          launchActivity: 'com.zotok.CustomActivity',
        },
        timestamp: Date.now(),
        showTimestamp: true,
      },
      data: remoteMessage.data,
    });
  } else {
    const defaultChannelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Notifications',
      importance: AndroidImportance.DEFAULT,
      sound: 'default',
    });

    await notifee.displayNotification({
      id: 'default_notification',
      title: String(remoteMessage.data?.title),
      body: String(remoteMessage.data?.body),
      android: {
        channelId: defaultChannelId,
        smallIcon: 'ic_notification',
        importance: AndroidImportance.DEFAULT,
        visibility: AndroidVisibility.PUBLIC,
        sound: 'default',
        pressAction: { id: 'default' },
      },
      data: remoteMessage.data,
    });
  }
});

// --- Background event handler (Notifee) ---
notifee.onBackgroundEvent(async ({ type, detail }) => {
  const { notification, pressAction } = detail;

  console.log('Notifee background event:', type);

  if (type === EventType.ACTION_PRESS && pressAction?.id === 'answer') {
    // Handle "answer" action when app is in background/killed
    console.log('User answered the call');
    // Possibly launch a call screen or handle logic
  }

  if (type === EventType.PRESS) {
    console.log('Notification was pressed');
    // Navigate or handle tap
  }

  // Don't forget to remove the notification if
  if (notification?.id) await notifee.cancelNotification(notification?.id);
});

AppRegistry.registerComponent('Zotok', () => App);

AppRegistry.registerComponent('custom', () => CallScreen);

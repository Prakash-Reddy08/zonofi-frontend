import { AppRegistry } from 'react-native';
import App from './app/App';
import 'react-native-gesture-handler';
import 'react-native-get-random-values';
import notifee from '@notifee/react-native';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';

const onMessageReceived = async (
  message: FirebaseMessagingTypes.RemoteMessage
) => {
  console.log(message, 'MESS');
  //   const channelId = notifee.createChannel({
  //     id: 'default',
  //     name: 'Default Channel',
  //   });

  // Display a notification
  notifee.displayNotification({
    title: message.notification.title,
    body: message.notification.body,
    android: {
      channelId: 'channelId',

      pressAction: {
        id: 'default',
      },
    },
  });
};

messaging().setBackgroundMessageHandler(onMessageReceived);

AppRegistry.registerComponent('SellerNativeApp', () => App);

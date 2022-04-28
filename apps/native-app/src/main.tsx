import { AppRegistry } from 'react-native';
import App from './app/App';
import notifee from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import 'react-native-gesture-handler';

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

messaging().setBackgroundMessageHandler(async () => {
      onDisplayNotification(remoteMessage.notification.title, remoteMessage.notification.body)

}
);


AppRegistry.registerComponent('main', () => App);

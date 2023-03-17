import { AppRegistry } from 'react-native';
import App from './app/App';
import 'react-native-gesture-handler';
import 'react-native-get-random-values';
import messaging from '@react-native-firebase/messaging';
import notifee from '@notifee/react-native';
import _ from 'lodash';
import { displayNotifications } from '@zonofi/seller-utilities';
import { dispatch, storeNotification } from '@zonofi/seller-rtk-store';

messaging().setBackgroundMessageHandler(displayNotifications);

notifee.onBackgroundEvent(async ({ type, detail }) => {
  const { notification, pressAction } = detail;
  console.log(notification, 'notification');
  dispatch(
    storeNotification({
      notification: notification,
      eventType: type,
    })
  );
});

AppRegistry.registerComponent('Zono', () => App);

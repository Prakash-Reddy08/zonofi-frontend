import { AppRegistry } from 'react-native';
import App from './app/App';
import 'react-native-gesture-handler';
import 'react-native-get-random-values';
import messaging from '@react-native-firebase/messaging';
import _ from 'lodash';
import { displayNotifications } from '@zonofi/seller-utilities';

messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  await displayNotifications(remoteMessage, remoteMessage.data);
});

AppRegistry.registerComponent('Zono', () => App);

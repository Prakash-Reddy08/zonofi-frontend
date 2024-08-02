import { AppRegistry } from 'react-native';
import 'react-native-gesture-handler';
import 'react-native-get-random-values';
import messaging from '@react-native-firebase/messaging';
import App from './app/App';

messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  console.log(
    'setBackgroundMessageHandler remoteMessage ::-------->',
    remoteMessage
  );
});

AppRegistry.registerComponent('Zotok', () => App);

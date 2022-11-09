import { AppRegistry } from 'react-native';
import App from './app/App';
import 'react-native-gesture-handler';
import messaging from '@react-native-firebase/messaging';

// Note that an async function or a function that returns a Promise
// is required for both subscribers.
async function onMessageReceived(message) {
  // Do something
  console.log('aspdsos');
}

messaging().onMessage(onMessageReceived);
messaging().setBackgroundMessageHandler(onMessageReceived);

AppRegistry.registerComponent('SellerNativeApp', () => App);

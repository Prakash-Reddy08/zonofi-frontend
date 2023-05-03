import { fcmService } from '../FCM/FCMService';

// removed seller store

// import { pubnubOperations, dispatch } from '@zonofi/seller-store';
import { navigatePathToScreen } from './NavigateNotificationToScreen';
import { Platform } from 'react-native';
import { localNotificationService } from './LocalNotificationService';
import { localStorage } from '../../lib';

function onRegister(token) {
  // console.log('onRegister: ', token);
  localStorage.setItem('fcmToken', token);

  if (token) {
    // dispatch(
    //   pubnubOperations.addFCMChannel({
    //     fcmToken: token || '',
    //   })
    // );
  }
}

function onNotification(notify) {
  if (Platform.OS === 'web') {
    if (notify) {
      const { body, title } = notify ?? {};
      const notification = new Notification(title, { body });
      notification.onclick = (event) => {
        event.preventDefault();
        onOpenNotification(notify);
        notification.close();
      };
    }
  } else {
    // console.log('[App] onNotification: ', notify);
    const options = {
      soundName: 'default',
      playSound: true, //,
      // largeIcon: 'ic_launcher', // add icon large for Android (Link: app/src/main/mipmap)
      // smallIcon: 'ic_launcher' // add icon small for Android (Link: app/src/main/mipmap)
    };
    // localNotificationService.showNotification(
    //   0,
    //   notify.title,
    //   notify.body,
    //   notify,
    //   options,
    // );
  }
}

function onOpenNotification(notify) {
  // console.log('onOpenNotification: ', notify);
  navigatePathToScreen(
    handler.linkTo,
    handler.isWeb ? notify.path : notify.data?.path,
    handler.isWeb ? notify.params : notify.data?.params
  );
}

class PushNotificationsHandler {
  isWeb = Platform.OS === 'web';
  linkTo;

  setUpFirebase = (linkTo) => {
    this.linkTo = linkTo;
    if (!this.isWeb) {
      fcmService.registerAppWithFCM();
    }

    fcmService.register(onRegister, onNotification, onOpenNotification);
    if (!this.isWeb) {
      localNotificationService.configure(onOpenNotification);
    }
  };
}

let handler = new PushNotificationsHandler();
export default handler;

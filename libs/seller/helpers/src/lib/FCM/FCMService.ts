//@ts-nocheck
import messaging from './Firebase.web';
import { Platform } from 'react-native';
import { envConfig } from '../../lib';
import firebaseConfig from './FirebaseConfig';

class FCMService {
  register = (onRegister, onNotification, onOpenNotification) => {
    this.checkPermission(onRegister);
    this.createNotificationListeners(
      onRegister,
      onNotification,
      onOpenNotification
    );
  };

  registerAppWithFCM = async () => {
    if (Platform.OS === 'ios') {
      await messaging().registerDeviceForRemoteMessages();
      await messaging().setAutoInitEnabled(true);
    }
  };

  checkPermission = (onRegister) => {
    const checkPermissionPromise =
      Platform.OS === 'web'
        ? this.checkWebPermission()
        : this.checkNativePermission();
    checkPermissionPromise
      .then((enabled) => {
        if (enabled) {
          // User has permissions
          this.getToken(onRegister);
        } else {
          // User doesn't have permission
          this.requestPermission(onRegister);
        }
      })
      .catch((error) => {
        // console.log('[FCMService] Permission rejected ', error);
      });
  };

  checkWebPermission = () => {
    if (!('Notification' in window)) {
      // console.log('This browser does not support system notifications');
      return Promise.reject(
        'This browser does not support system notifications'
      );
    } else if (Notification.permission === 'granted') {
      return Promise.resolve(true);
    } else if (Notification.permission !== 'denied') {
      return Promise.resolve(false);
    } else {
      return Promise.reject('');
    }
  };

  checkNativePermission = () => {
    return messaging().hasPermission();
  };

  getToken = (onRegister) => {
    const tokenSuccessFn = (fcmToken) => {
      if (fcmToken) {
        onRegister(fcmToken);
      } else {
        // console.log('[FCMService] User does not have a device token');
      }
    };

    const tokenFailureFn = (error) => {
      // console.log('[FCMService] getToken rejected ', error);
    };

    if (Platform.OS === 'web') {
      navigator.serviceWorker
        .register(
          `/firebase-messaging-sw.js?${new URLSearchParams(firebaseConfig)}`,
          { scope: '/' }
        )
        .then((registration) => {
          registration.update();
          messaging()
            .getToken({
              vapidKey: envConfig.getConfigValue('REACT_APP_WEB_VAPID_KEY'),
              serviceWorkerRegistration: registration,
            })
            .then(tokenSuccessFn)
            .catch(tokenFailureFn);
        })
        .catch((err) => {
          // console.log('service worker registration error');
        });
    } else {
      messaging().getToken().then(tokenSuccessFn).catch(tokenFailureFn);
    }
  };

  requestPermission = (onRegister) => {
    messaging()
      .requestPermission()
      .then(() => {
        this.getToken(onRegister);
      })
      .catch((error) => {
        // console.log('[FCMService] Request Permission rejected ', error);
      });
  };

  deleteToken = () => {
    // console.log('[FCMService] deleteToken ');
    messaging()
      .deleteToken()
      .catch((error) => {
        // console.log('[FCMService] Delete token error ', error);
      });
  };

  createNotificationListeners = (
    onRegister,
    onNotification,
    onOpenNotification
  ) => {
    if (Platform.OS !== 'web') {
      // When the application is running, but in the background
      messaging().onNotificationOpenedApp((remoteMessage) => {
        // console.log(
        //   '[FCMService] onNotificationOpenedApp Notification caused app to open from background state:',
        //   remoteMessage,
        // );
        if (remoteMessage) {
          // const notification = remoteMessage.notification;
          onOpenNotification(remoteMessage);
          // this.removeDeliveredNotification(notification.notificationId)
        }
      });

      // When the application is opened from a quit state.
      messaging()
        .getInitialNotification()
        .then((remoteMessage) => {
          // // console.log(
          //   '[FCMService] getInitialNotification Notification caused app to open from quit state:',
          //   remoteMessage,
          // );

          if (remoteMessage) {
            const notification = remoteMessage.notification;
            onOpenNotification(notification);
            //  this.removeDeliveredNotification(notification.notificationId)
          }
        });
    }

    // Foreground state messages
    this.messageListener = messaging().onMessage(async (remoteMessage) => {
      // console.log('[FCMService] A new FCM message arrived!', remoteMessage);
      if (remoteMessage) {
        let notification = null;
        if (Platform.OS === 'ios') {
          notification = remoteMessage.data.notification;
        } else if (Platform.OS === 'web') {
          onNotification({
            ...remoteMessage.notification,
            ...remoteMessage.data,
          });
        } else {
          notification = remoteMessage.notification;
        }
        onNotification(notification);
      }
    });

    // Triggered when have new token
    messaging().onTokenRefresh((fcmToken) => {
      // console.log('[FCMService] New token refresh: ', fcmToken);
      onRegister(fcmToken);
    });
  };

  unRegister = () => {
    this.messageListener();
  };
}

export const fcmService = new FCMService();

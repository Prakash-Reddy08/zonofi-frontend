import notifee, { EventType } from '@notifee/react-native';
import { NavigationService } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';
import messaging, { firebase } from '@react-native-firebase/messaging';

export const useNotificationServices = () => {
  async function onDisplayNotification(
    title: string,
    body: string,
    data: { [key: string]: string | number | object }
  ) {
    try {
      console.log(
        'onNotificationListener onDisplayNotification ::-------->',
        data
      );
      const channelId = await notifee.createChannel({
        id: 'orders',
        name: 'Orders',
      });

      // Display a notification
      await notifee.displayNotification({
        title: title,
        body: body,
        android: {
          channelId,
          smallIcon: 'ic_launcher_round',
          pressAction: {
            id: 'default',
          },
        },
        data: data,
      });
      // const permissions = await notifee.requestPermission();
      // if (permissions.authorizationStatus === AuthorizationStatus.AUTHORIZED) {

      // }
    } catch (error) {
      console.log('onDisplayNotification error ::-------->', error);
    }
  }

  const navigateToOrderDetailScreen = (
    orderId?: string | number | object,
    id?: string | number | object
  ) => {
    console.log('navigateToOrderDetailScreen ::-------->', { orderId, id });
    if (id || orderId) {
      NavigationService.navigate(ZONOAPPROUTES.ORDER_STACK, {
        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
        params: {
          id: id || orderId,
        },
      });
    }
  };

  const foregroundEventListener = () => {
    return notifee.onForegroundEvent(({ type, detail }) => {
      console.log(
        'foregroundEventListener onForegroundEvent ::-------->',
        detail
      );

      switch (type) {
        case EventType.PRESS:
          console.log(
            'foregroundEventListener EventType.PRESS ::-------->',
            detail
          );
          if (
            typeof detail.notification.data?.id === 'string' ||
            typeof detail.notification.data?.orderId === 'string'
          ) {
            navigateToOrderDetailScreen(
              detail.notification.data?.orderId,
              detail.notification.data?.id
            );
          }
          break;
      }
    });
  };

  const onNotificationListener = () => {
    try {
      return messaging().onMessage(async (remoteMessage) => {
        console.log(
          'onNotificationListener remoteMessage ::-------->',
          remoteMessage
        );
        await onDisplayNotification(
          remoteMessage.notification.title,
          remoteMessage.notification.body,
          { ...remoteMessage.data }
        );
      });
    } catch (error) {
      console.log('onNotificationListener ::-------->', error);
      return null;
    }
  };

  async function onAppBootstrap() {
    try {
      console.log('onAppBootstrap ::-------->', firebase.apps.length);
      await messaging().registerDeviceForRemoteMessages();
    } catch (error) {
      console.log('onAppBootstrap error ::-------->', error);
    }
  }

  async function onAppOpenedInitialiNotification() {
    try {
      const initialNotification = await notifee.getInitialNotification();
      console.log(
        'onAppOpenedInitialiNotification getInitialNotification ::-------->',
        initialNotification
      );

      if (initialNotification) {
        if (initialNotification.notification?.data?.id) {
          NavigationService.navigate(ZONOAPPROUTES.ORDER_STACK, {
            screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
            params: { id: initialNotification.notification.data?.id },
          });
        }
      }
    } catch (error) {
      console.log('onAppOpenedInitialiNotification error ::-------->', error);
    }
  }

  const onMessagingInitialNotification = () => {
    messaging()
      .getInitialNotification()
      .then(async (notification) => {
        console.log(
          'getInitialNotification notification ::-------->',
          notification
        );
        if (notification && (
          typeof notification?.data?.id === 'string' ||
          typeof notification?.data?.orderId === 'string'
        )) {
          navigateToOrderDetailScreen(
            notification.data?.orderId,
            notification.data?.id
          );
        }
      })
      .catch((error) =>
        console.log('onMessagingInitialNotification error ::-------->', error)
      );
  };

  return {
    foregroundEventListener,
    onNotificationListener,
    onAppBootstrap,
    onAppOpenedInitialiNotification,
    onMessagingInitialNotification,
  };
};

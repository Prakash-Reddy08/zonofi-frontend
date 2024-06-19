import notifee, { AuthorizationStatus, EventType } from '@notifee/react-native';
import { NavigationService } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';
import messaging from '@react-native-firebase/messaging';

export const useNotificationServices = () => {
  async function onDisplayNotification(
    title: string,
    body: string,
    data: { [key: string]: string | number | object }
  ) {
    const permissions = await notifee.requestPermission();
    console.log(
      'onNotificationListener onDisplayNotification ::-------->',
      data
    );

    if (permissions.authorizationStatus === AuthorizationStatus.AUTHORIZED) {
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
    }
  }

  const navigateToOrderDetailScreen = (
    orderId?: string | number | object,
    id?: string | number | object
  ) => {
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
      console.error('onNotificationListener ::-------->', error);
      return null;
    }
  };

  async function onAppBootstrap() {
    await messaging().registerDeviceForRemoteMessages();
  }

  async function onAppOpenedInitialiNotification() {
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
  }

  const onMessagingInitialNotification = () => {
    messaging()
      .getInitialNotification()
      .then(async (notification) => {
        console.log(
          'getInitialNotification notification ::-------->',
          notification
        );
        if (
          typeof notification.data?.id === 'string' ||
          typeof notification.data?.orderId === 'string'
        ) {
          navigateToOrderDetailScreen(
            notification.data?.orderId,
            notification.data?.id
          );
        }
      });
  };

  return {
    foregroundEventListener,
    onNotificationListener,
    onAppBootstrap,
    onAppOpenedInitialiNotification,
    onMessagingInitialNotification,
  };
};

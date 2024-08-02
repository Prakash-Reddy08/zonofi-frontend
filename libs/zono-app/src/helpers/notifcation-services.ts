import notifee, { EventType } from '@notifee/react-native';
import { NavigationService } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';
import messaging from '@react-native-firebase/messaging';

export const useNotificationServices = () => {
  async function onDisplayNotification(
    title: string,
    body: string,
    data: { [key: string]: string | number | object }
  ) {
    try {
      const channelId = await notifee.createChannel({
        id: 'orders',
        name: 'Orders',
        sound: 'default',
      });

      // Display a notification
      await notifee.displayNotification({
        title: title,
        body: body,
        android: {
          channelId,
          smallIcon: 'ic_launcher',
          pressAction: {
            id: 'default',
          },
          sound: 'default',
        },
        data: data,
      });
    } catch (error) {
      console.log('error ::---->', error);
    }
  }

  const navigateToOrderDetailScreen = (
    orderId: string | number | object,
    customerId: string | number | object,
    pofileId?: string | number | object,
    importSource?: string | number | object
  ) => {
    if (orderId) {
      NavigationService.navigate(ZONOAPPROUTES.ORDER_STACK, {
        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
        params: {
          orderId,
          customerId,
        },
      });
    }
  };

  const foregroundEventListener = () => {
    return notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.PRESS:
          if (
            typeof detail.notification.data?.id === 'string' ||
            typeof detail.notification.data?.orderId === 'string'
          ) {
            navigateToOrderDetailScreen(
              detail.notification.data?.orderId,
              detail.notification.data?.pofileId,
              detail.notification.data?.importSource,
              detail.notification.data?.customerId
            );
          }
          break;
      }
    });
  };

  const onNotificationListener = () => {
    try {
      return messaging().onMessage(async (remoteMessage) => {
        await onDisplayNotification(
          remoteMessage.notification.title,
          remoteMessage.notification.body,
          { ...remoteMessage.data }
        );
      });
    } catch (error) {
      return null;
    }
  };

  async function onAppBootstrap() {
    await messaging().registerDeviceForRemoteMessages();
  }

  async function onAppOpenedInitialiNotification() {
    const initialNotification = await notifee.getInitialNotification();

    if (initialNotification) {
      if (initialNotification.notification?.data?.id) {
        NavigationService.navigate(ZONOAPPROUTES.ORDER_STACK, {
          screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
          params: {
            orderId:
              initialNotification.notification.data?.id ||
              initialNotification.notification.data?.pofileId,
            customerId: initialNotification.notification.data?.customerIds,
          },
        });
      }
    }
  }

  const onMessagingInitialNotification = () => {
    messaging()
      .getInitialNotification()
      .then(async (notification) => {
        if (
          notification &&
          (typeof notification?.data?.id === 'string' ||
            typeof notification?.data?.orderId === 'string')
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

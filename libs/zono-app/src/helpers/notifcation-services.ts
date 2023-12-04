import notifee, { AuthorizationStatus, EventType } from '@notifee/react-native';
import React from 'react';
import { NavigationService } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';

export const useNotificationServices = () => {
  async function onDisplayNotification(title: string, body: string, data: any) {
    const permissions = await notifee.requestPermission();

    if (permissions.authorizationStatus === AuthorizationStatus.AUTHORIZED) {
      const channelId = await notifee.createChannel({
        id: 'orders',
        name: 'Orders',
      });

      // Display a notification
      await notifee.displayNotification({
        title: title,
        body: body,
        data: data,
        android: {
          channelId,
          smallIcon: 'ic_launcher_round',
          pressAction: {
            id: 'default',
          },
        },
      });
    }
  }

  React.useEffect(() => {
    return notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.PRESS:
          if (
            detail.notification.data?.id ||
            detail.notification.data?.orderId
          ) {
            NavigationService.navigate(ZONOAPPROUTES.ORDER_STACK, {
              screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
              params: {
                id:
                  detail.notification.data?.id ||
                  detail.notification.data?.orderId,
              },
            });
          }
          break;
      }
    });
  }, []);

  async function onAppBootstrap() {
    await messaging().registerDeviceForRemoteMessages();
  }

  async function bootstrap() {
    const initialNotification = await notifee.getInitialNotification();

    if (initialNotification) {
      if (initialNotification.notification?.data?.id) {
        NavigationService.navigate(ZONOAPPROUTES.ORDER_STACK, {
          screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
          params: { id: initialNotification.notification.data?.id },
        });
      }
    }
  }

  React.useEffect(() => {
    bootstrap();
    onAppBootstrap();

    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      await onDisplayNotification(
        remoteMessage.notification.title,
        remoteMessage.notification.body,
        { ...remoteMessage.data }
      );
    });

    return unsubscribe;
  }, []);

  return {
    onDisplayNotification,
  };
};

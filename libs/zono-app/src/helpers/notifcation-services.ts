import notifee, { AuthorizationStatus, EventType } from '@notifee/react-native';
import { NavigationService } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';
import messaging from '@react-native-firebase/messaging';
import {
  getSelectedPrincipalAccount,
  store,
  useLazyGetEventsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

export const useNotificationServices = () => {
  const [fetchEvents] = useLazyGetEventsQuery();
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

  const navigateToOrderDetailScreen = (orderId?: string, id?: string) => {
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
    return messaging().onMessage(async (remoteMessage) => {
      await onDisplayNotification(
        remoteMessage.notification.title,
        remoteMessage.notification.body,
        { ...remoteMessage.data }
      );
      const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
      await fetchEvents({
        workspaceId: selectedPrincipal.workspaceId,
        params: {
          startDate: moment().format('MM-DD-YYYY'),
          pageNo: 1,
        },
      }).unwrap();
    });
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
          params: { id: initialNotification.notification.data?.id },
        });
      }
    }
  }

  const onMessagingInitialNotification = () => {
    messaging()
      .getInitialNotification()
      .then(async (notification) => {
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

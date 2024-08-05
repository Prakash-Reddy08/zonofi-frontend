import notifee, { EventType } from '@notifee/react-native';
import { NavigationService } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';
import messaging from '@react-native-firebase/messaging';
import { ImportSourceEnum } from '../types';
import { dispatch, updateSelectedPrincipal } from '@zonofi/seller-rtk-store';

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
    workspaceId?: string | number | object,
    orderId?: string | number | object,
    customerId?: string | number | object,
    pofileId?: string | number | object,
    importSource?: string | number | object
  ) => {
    dispatch(
      updateSelectedPrincipal({
        principalWorkspaceId: String(workspaceId),
        inviteId: String(customerId),
        customerName: '',
        id: '',
        workspaceId: '',
      })
    );
    NavigationService.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: {
        orderId: importSource == ImportSourceEnum.MANUAL ? orderId : pofileId,
      },
    });
  };

  const foregroundEventListener = () => {
    return notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.PRESS:
          const { data } = detail.notification;
          if (
            typeof data?.id === 'string' ||
            typeof data?.orderId === 'string'
          ) {
            navigateToOrderDetailScreen(
              data?.principalWorkspaceId,
              data?.orderId,
              data?.inviteId,
              data?.poNumber,
              data?.orderType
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
      return () => {};
    }
  };

  async function onAppBootstrap() {
    await messaging().registerDeviceForRemoteMessages();
  }

  async function onAppOpenedInitialiNotification() {
    const initialNotification = await notifee.getInitialNotification();

    if (initialNotification) {
      const { data } = initialNotification.notification;
      if (typeof data?.id === 'string' || typeof data?.orderId === 'string') {
        navigateToOrderDetailScreen(
          data?.principalWorkspaceId,
          data?.orderId,
          data?.inviteId,
          data?.poNumber,
          data?.orderType
        );
      }
    }
  }

  const onMessagingInitialNotification = () => {
    messaging()
      .getInitialNotification()
      .then(async (notification) => {
        const { data } = notification || {};
        if (
          data &&
          (typeof data?.id === 'string' || typeof data?.orderId === 'string')
        ) {
          navigateToOrderDetailScreen(
            data?.principalWorkspaceId,
            data?.orderId,
            data?.inviteId,
            data?.poNumber,
            data?.orderType
          );
        }
      });
  };

  const onBackgroundNotification = () => {
    messaging().onNotificationOpenedApp((remoteMessage) => {
      const { data } = remoteMessage;
      if (typeof data?.id === 'string' || typeof data?.orderId === 'string') {
        navigateToOrderDetailScreen(
          data?.principalWorkspaceId,
          data?.orderId,
          data?.inviteId,
          data?.poNumber,
          data?.orderType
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
    onBackgroundNotification,
  };
};

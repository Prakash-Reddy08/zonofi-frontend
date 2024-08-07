import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import { NavigationService } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';
import messaging from '@react-native-firebase/messaging';
import { ImportSourceEnum } from '../types';
import { dispatch, updateSelectedPrincipal } from '@zonofi/seller-rtk-store';

export const useNotificationServices = () => {
  const createChannel = async () => {
    return notifee.createChannel({
      id: 'orders',
      name: 'Orders',
      sound: 'default',
      importance: AndroidImportance.HIGH,
      vibration: true,
      vibrationPattern: [300, 500],
    });
  };

  const displayNotification = async (
    title: string,
    body: string,
    data: { [key: string]: string | number | object }
  ) => {
    try {
      const channelId = await createChannel();
      await notifee.displayNotification({
        title,
        body,
        android: {
          channelId,
          smallIcon: 'ic_launcher',
          pressAction: {
            id: 'default',
          },
          sound: 'default',
          importance: AndroidImportance.HIGH,
          vibrationPattern: [300, 500],
        },
        data,
      });
    } catch (error) {
      console.error('Error displaying notification:', error);
    }
  };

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
        orderId: importSource === ImportSourceEnum.MANUAL ? orderId : pofileId,
      },
    });
  };

  const handleNotificationPress = (data: any) => {
    if (typeof data?.id === 'string' || typeof data?.orderId === 'string') {
      navigateToOrderDetailScreen(
        data?.principalWorkspaceId,
        data?.orderId,
        data?.inviteId,
        data?.poNumber,
        data?.orderType
      );
    }
  };

  const foregroundEventListener = () => {
    return notifee.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.PRESS) {
        handleNotificationPress(detail.notification.data);
      }
    });
  };

  const onNotificationListener = () => {
    return messaging().onMessage(async (remoteMessage) => {
      await displayNotification(
        remoteMessage.notification.title,
        remoteMessage.notification.body,
        { ...remoteMessage.data }
      );
    });
  };

  const onAppBootstrap = async () => {
    await messaging().registerDeviceForRemoteMessages();
  };

  const onAppOpenedInitialNotification = async () => {
    const initialNotification = await notifee.getInitialNotification();
    if (initialNotification) {
      handleNotificationPress(initialNotification.notification.data);
    }
  };

  const onMessagingInitialNotification = async () => {
    const notification = await messaging().getInitialNotification();
    if (notification?.data) {
      handleNotificationPress(notification.data);
    }
  };

  // const onBackgroundDisplayNotification = () => {
  //   return messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  //     await displayNotification(
  //       remoteMessage.notification.title,
  //       remoteMessage.notification.body,
  //       { ...remoteMessage.data }
  //     );
  //   });
  // };

  // const backgroundEventListener = () => {
  //   return notifee.onBackgroundEvent(async ({ type, detail }) => {
  //     if (type === EventType.PRESS) {
  //       handleNotificationPress(detail.notification.data);
  //     }
  //   });
  // };

  const onBackgroundNotification = () => {
    return messaging().onNotificationOpenedApp((remoteMessage) => {
      handleNotificationPress(remoteMessage.data);
    });
  };

  return {
    foregroundEventListener,
    onNotificationListener,
    onAppBootstrap,
    onAppOpenedInitialNotification,
    onMessagingInitialNotification,
    onBackgroundNotification,
    // onBackgroundDisplayNotification,
    // backgroundEventListener,
  };
};

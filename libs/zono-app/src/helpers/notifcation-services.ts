import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import { NavigationService } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';
import messaging from '@react-native-firebase/messaging';
import { ImportSourceEnum } from '../types';
import {
  dispatch,
  updateCurrentChannel,
  updateNotifyOrderStatus,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import { InteractionManager } from 'react-native';

export const useNotificationServices = () => {
  // Create a notification channel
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

  // Display a notification to the user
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

  // Navigate to the order detail screen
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

  const navigateToOrdersList = (status: string) => {
    dispatch(updateNotifyOrderStatus(status));
    NavigationService.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
    });
  };

  // Handle the action when a notification is pressed
  const handleNotificationPress = (data: any) => {
    if (data?.status) {
      navigateToOrdersList(data.status);
    }

    if (data?.conversationId) {
      NavigationService.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_DETAILS_SCREEN,
        params: {
          conversationId: data?.conversationId,
          customerId: data?.customerId,
          customerName: data?.customerName,
        },
      });
    }

    if (typeof data?.id === 'string' || typeof data?.orderId === 'string') {
      navigateToOrderDetailScreen(
        data?.principalWorkspaceId,
        data?.orderId,
        data?.inviteId,
        data?.poNumber,
        data?.orderType
      );
    }

    if (data.channelId && typeof data?.channelId === 'string') {
      setTimeout(() => {
        dispatch(updateCurrentChannel(data.channelId));
        NavigationService.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
          params: {
            id: data.channelId,
            fromNotification: true,
          },
        });
      }, 1000);
    }
  };

  // Set up an event listener for foreground notifications
  const foregroundEventListener = () => {
    return notifee.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.PRESS) {
        handleNotificationPress(detail.notification?.data);
      }
    });
  };

  // Handle incoming messages when the app is in the foreground
  const onNotificationListener = () => {
    return messaging().onMessage(async (remoteMessage) => {
      await displayNotification(
        remoteMessage.notification?.title || '',
        remoteMessage.notification?.body || '',
        { ...remoteMessage.data }
      );
    });
  };

  // Register the device for remote messages
  const onAppBootstrap = async () => {
    await messaging().registerDeviceForRemoteMessages();
  };

  //Handle initial Firebase notification when the app is opened from a quit state
  const onMessagingInitialNotification = async () => {
    const notification = await messaging().getInitialNotification();
    if (notification?.data) {
      InteractionManager.runAfterInteractions(() => {
        handleNotificationPress(notification.data);
      });
    }
  };

  // Handle notifications when the app is in the background
  const onBackgroundNotification = () => {
    return messaging().onNotificationOpenedApp(async (remoteMessage) => {
      handleNotificationPress(remoteMessage.data);
    });
  };

  const backgroundEventListener = () => {
    return notifee.onBackgroundEvent(async ({ type, detail }) => {
      if (type === EventType.PRESS) {
        handleNotificationPress(detail.notification?.data);
      }
    });
  };

  // const onBackgroundDisplayNotification = () => {
  //   return messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  //     await displayNotification(
  //       remoteMessage.notification.title,
  //       remoteMessage.notification.body,
  //       { ...remoteMessage.data }
  //     );
  //     handleNotificationPress(remoteMessage.data);
  //   });
  // };

  return {
    foregroundEventListener,
    onNotificationListener,
    onAppBootstrap,
    onMessagingInitialNotification,
    onBackgroundNotification,
    backgroundEventListener,
    // onBackgroundDisplayNotification,
  };
};

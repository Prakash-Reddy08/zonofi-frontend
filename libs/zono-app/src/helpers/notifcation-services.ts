import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import { NavigationService } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';

import { getApp } from '@react-native-firebase/app';
import {
  getMessaging,
  onMessage,
  getInitialNotification,
  onNotificationOpenedApp,
  registerDeviceForRemoteMessages,
  isDeviceRegisteredForRemoteMessages,
} from '@react-native-firebase/messaging';

import { ImportSourceEnum } from '../types';
import {
  dispatch,
  updateCurrentChannel,
  updateNotifyOrderStatus,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import { InteractionManager } from 'react-native';

// ⚡ create app + messaging instances
const app = getApp();
const messaging = getMessaging(app);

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

  // Display a notification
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

  // Navigate to order detail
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

  // Handle press action
  const handleNotificationPress = (data: any) => {
    if (data?.status) {
      navigateToOrdersList(data.status);
    }

    if (data?.conversationId) {
      NavigationService.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_DETAILS_SCREEN,
        params: {
          conversationId: data?.conversationId,
          isNotification: true,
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

  // Foreground Notifee events
  const foregroundEventListener = () => {
    return notifee.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.PRESS) {
        handleNotificationPress(detail.notification?.data);
      }
    });
  };

  // Foreground FCM listener
  const onNotificationListener = () => {
    return onMessage(messaging, async (remoteMessage) => {
      await displayNotification(
        remoteMessage.notification?.title || '',
        remoteMessage.notification?.body || '',
        { ...remoteMessage.data }
      );
    });
  };

  // Register device
  const onAppBootstrap = async () => {
    if (!isDeviceRegisteredForRemoteMessages(messaging)) {
      await registerDeviceForRemoteMessages(messaging);
    }
  };

  // Initial notification from quit state
  const onMessagingInitialNotification = async () => {
    const notification = await getInitialNotification(messaging);
    if (notification?.data) {
      InteractionManager.runAfterInteractions(() => {
        handleNotificationPress(notification.data);
      });
    }
  };

  // Background notification
  const onBackgroundNotification = () => {
    return onNotificationOpenedApp(messaging, async (remoteMessage) => {
      handleNotificationPress(remoteMessage.data);
    });
  };

  // Background Notifee events
  const backgroundEventListener = () => {
    return notifee.onBackgroundEvent(async ({ type, detail }) => {
      if (type === EventType.PRESS) {
        handleNotificationPress(detail.notification?.data);
      }
    });
  };

  return {
    foregroundEventListener,
    onNotificationListener,
    onAppBootstrap,
    onMessagingInitialNotification,
    onBackgroundNotification,
    backgroundEventListener,
  };
};

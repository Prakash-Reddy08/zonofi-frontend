import { MessageType, shift, Strings } from '@zonofi/shared';
import notifee, { AndroidColor, EventType } from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { navigationRef } from '@zonofi/zono-money-helpers';
import { getConditionalNavigationShiftCases } from '../functions';
import {
  dispatch,
  MessageAdditionalInfo,
  Notification,
  PnGcm,
  PnGcmData,
  showNotificationToast,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const displayNotifications = async (
  message: FirebaseMessagingTypes.RemoteMessage | PnGcm
) => {
  const pnGCMMessage = message as PnGcm;
  if (message.data) {
    const notification = JSON.parse(
      pnGCMMessage.data.notification as string
    ) as Notification;

    const messageData = message.data;
    const channelId = await notifee.createChannel({
      id: `${Strings.NOTIFICATION_CHANNEL}_${messageData.messageType}`,
      name: `${Strings.NOTIFICATION_CHANNEL}_${messageData.messageType}`,
    });

    const persistData = await AsyncStorage.getItem('persist:root');
    const userId = persistData
      ? JSON.parse(JSON.parse(persistData).userAuth).userData?.id
      : '';

    if (message) {
      switch (messageData.messageType) {
        case MessageType.TEXT_MESSAGE: {
          const addInfo = JSON.parse(
            messageData.addInfo as string
          ) as MessageAdditionalInfo;
          if (userId !== addInfo?.senderId)
            displayNotification(
              notification.title,
              notification.body,
              messageData as PnGcmData,
              channelId
            );
          break;
        }
        default:
          displayNotification(
            notification.title,
            notification.body,
            messageData as PnGcmData,
            channelId
          );
          break;
      }
    }
  }
};

const displayNotification = async (
  title: string,
  body: string,
  data: PnGcmData,
  channelId: string
) => {
  await notifee.displayNotification({
    title: title,
    body: body,
    data: data,
    android: {
      color: AndroidColor.PURPLE,
      channelId,
      colorized: true,
      showTimestamp: true,
      smallIcon: 'bootsplash_logo',
      pressAction: {
        id: 'action_id',
        launchActivity: 'default',
      },
    },
  });
};

export const onNotificationEvent = (
  message: PnGcmData,
  eventType: EventType
) => {
  if (!_.isUndefined(message)) {
    switch (eventType) {
      case EventType.DISMISSED:
        break;
      case EventType.PRESS:
        conditionalNavigation(message);
        break;
      case EventType.ACTION_PRESS:
        break;
    }
  }
};

export const notificationForegroundEvent = () => {
  return notifee.onForegroundEvent(({ type, detail }) => {
    console.log(type, JSON.stringify(detail), 'POPS');
    const message: PnGcmData = detail?.notification?.data;
    dispatch(
      showNotificationToast({
        message: JSON.parse(message?.notification).body ?? '',
        canDisplay: true,
        customerName: JSON.parse(message?.notification).title ?? '',
      })
    );
    // conditionalNavigation(messageData);
    onNotificationEvent(message, type);
  });
};

export const notificationAppOpenedListener = (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage | PnGcm
) => {
  const messageData: PnGcmData = remoteMessage?.data;
  console.warn(messageData, 'messageData');
  conditionalNavigation(messageData);
};

const navigateToScreen = (stack: string, screen: string, params?: any) => {
  const navigatorIsReady = navigationRef.isReady();
  if (navigatorIsReady) {
    navigationRef.navigate(stack, {
      screen: screen,
      params: params,
    });
  }
};

export const conditionalNavigation = (data: PnGcmData) => {
  const navigationBody = getConditionalNavigationShiftCases(
    navigateToScreen,
    data.addInfo as string,
    data.eventType
  );
  const relevantNavigation = shift(navigationBody, 'default');
  relevantNavigation(getMessageType(data.messageType));
};

const getMessageType = (messageType: MessageType) => {
  if (Object.values(MessageType).includes(messageType)) {
    return messageType;
  } else {
    return 'default';
  }
};

import { Strings } from '@zonofi/shared';
import { MessageType, PushNotificationData } from '../types';
import notifee, {
  AndroidColor,
  AndroidStyle,
  EventType,
  AndroidGroupAlertBehavior,
} from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import {
  navigationRef,
  SELLER_NATIVE_APP_ROUTES,
} from '@zonofi/zono-money-helpers';

export const displayNotifications = async (
  message: FirebaseMessagingTypes.RemoteMessage,
  messageData: PushNotificationData
) => {
  console.log(message, 'MESS123');
  const channelId = await notifee.createChannel({
    id: `${Strings.NOTIFICATION_CHANNEL}_${messageData.messageType}`,
    name: `${Strings.NOTIFICATION_CHANNEL}_${messageData.messageType}`,
  });

  if (message) {
    switch (messageData.messageType) {
      case MessageType.TEXT_MESSAGE:
        await notifee.displayNotification({
          title: message.notification?.title,
          body: message.notification?.body,
          data: message.data,
          android: {
            color: AndroidColor.PURPLE,
            channelId,
            colorized: true,
            showTimestamp: true,
            smallIcon: 'bootsplash_logo',
            style: {
              type: AndroidStyle.MESSAGING,
              person: {
                name: messageData.title,
                icon: messageData.imgUrl,
              },
              messages: [
                {
                  text: message.notification?.body,
                  timestamp: Date.now(), // Now
                  person: {
                    name: message.notification?.title,
                    icon: messageData.imgUrl,
                  },
                },
              ],
            },
            actions: [
              {
                title: 'Reply',
                icon: 'https://my-cdn.com/icons/reply.png',

                pressAction: {
                  id: 'reply',
                },
                input: true,
              },
            ],
          },
        });
        break;
      case MessageType.TIMELINE:
        await notifee.displayNotification({
          title: message.notification?.title,
          body: message.notification?.body,
          data: message.data,
          android: {
            channelId,
            colorized: true,
            showTimestamp: true,
            smallIcon: 'bootsplash_logo',
            pressAction: {
              id: 'default',
            },
          },
        });
        break;
      default:
        break;
    }
  }
};

export const notificationForegroundEvent = () => {
  return notifee.onForegroundEvent(({ type, detail }) => {
    switch (type) {
      case EventType.DISMISSED:
        console.log('User dismissed notification', detail.notification);
        break;
      case EventType.PRESS:
        const channelId = JSON.parse(
          detail.notification.data?.params
        ).channelId;
        conditionalNavigation(detail.notification?.data.messageType, {
          channelId: channelId,
        });
        break;
      case EventType.ACTION_PRESS:
        //This event when you reply
        break;
    }
  });
};

export const notificationAppOpenedListener = (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage
) => {
  const messageData: PushNotificationData = remoteMessage.data;
  const channelId = JSON.parse(messageData.params).channelId;
  conditionalNavigation(messageData.messageType, { channelId: channelId });
};
const conditionalNavigation = (messageType: MessageType, params: Object) => {
  switch (messageType) {
    case MessageType.TEXT_MESSAGE:
      navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.CHATS_STACK,
        SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
        params
      );
      break;
    default:
      break;
  }
};

const navigateToScreen = (stack: string, screen: string, params?: Object) => {
  const navigatorIsReady = navigationRef.isReady();
  if (navigatorIsReady) {
    navigationRef.navigate(stack, {
      screen: screen,
      params: params,
    });
  }
};

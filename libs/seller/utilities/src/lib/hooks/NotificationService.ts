import { shift, Strings } from '@zonofi/shared';
import { MessageType, NavigationParams, PushNotificationData } from '../types';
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
import moment from 'moment';
import {
  getConditionalNavigationShiftCases,
  getMessageContentShiftCases,
} from '../functions';

export const displayNotifications = async (
  message: FirebaseMessagingTypes.RemoteMessage
) => {
  const messageData: PushNotificationData = message.data;
  const channelId = await notifee.createChannel({
    id: `${Strings.NOTIFICATION_CHANNEL}_${messageData.messageType}`,
    name: `${Strings.NOTIFICATION_CHANNEL}_${messageData.messageType}`,
  });
  console.log(message, 'MESS123');
  if (message) {
    switch (messageData.messageType) {
      case MessageType.TEXT_MESSAGE:
        await notifee.displayNotification({
          title: message.data?.title,
          body: message.data?.body,
          data: message.data,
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
            style: {
              type: AndroidStyle.MESSAGING,
              person: {
                name: messageData.title,
                icon: messageData.imgUrl,
              },
              messages: [
                {
                  text: message.data?.body,
                  timestamp: Date.now(), // Now
                  person: {
                    name: message.data?.title,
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
      default:
        await notifee.displayNotification({
          title: getRelevantMessageContent(
            message?.data?.messageType,
            {},
            message.data?.title,
            message.data?.body
          ).title,
          body: getRelevantMessageContent(
            message?.data?.messageType,
            {},
            message.data?.title,
            message.data?.body
          ).body,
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
        const messageData: PushNotificationData = detail.notification?.data;
        const additionalParams = messageData.addInfo;
        conditionalNavigation(messageData.messageType, {
          channelId: channelId,
          ...additionalParams,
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
  const additionalParams = messageData.addInfo;
  conditionalNavigation(messageData.messageType, {
    channelId: channelId,
    ...additionalParams,
  });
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

const getRelevantMessageContent = (
  messageType: MessageType,
  additionalInfo: any,
  title: string,
  body: string
) => {
  const messageBody = getMessageContentShiftCases(title, body);
  const relevantMessage = shift(messageBody, 'default');
  const getMessageContent = relevantMessage(getMessageType(messageType));
  const messageContent: { title: string; body: string } = getMessageContent();
  return messageContent;
};

const conditionalNavigation = (
  messageType: MessageType,
  params: NavigationParams
) => {
  const navigationBody = getConditionalNavigationShiftCases(
    navigateToScreen,
    params
  );
  const relevantNavigation = shift(navigationBody, 'default');
  relevantNavigation(getMessageType(messageType));
};

const getMessageType = (messageType: MessageType) => {
  if (Object.values(MessageType).includes(messageType)) {
    return messageType;
  } else {
    return 'default';
  }
};

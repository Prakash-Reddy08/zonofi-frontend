import { MessageType, shift, Strings } from '@zonofi/shared';
import notifee, {
  AndroidColor,
  AndroidStyle,
  EventType,
} from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
// import { navigationRef } from '@zonofi/zono-money-helpers';
import { getConditionalNavigationShiftCases } from '../functions';
import { Notification, PnGcm, PnGcmData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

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
    if (message) {
      await notifee.displayNotification({
        title: notification.title,
        body: notification.body,
        //TO-DO
        //@ts-ignore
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
        },
      });
    }
  }
};

export const notificationForegroundEvent = () => {
  return notifee.onForegroundEvent(({ type, detail }) => {
    if (!_.isUndefined(detail.notification?.data)) {
      //TO-DO
      //@ts-ignore
      const message: PnGcmData = detail?.notification?.data;
      switch (type) {
        case EventType.DISMISSED:
          console.log('User dismissed notification', detail.notification);
          break;
        case EventType.PRESS:
          conditionalNavigation(message);
          break;
        case EventType.ACTION_PRESS:
          //This event when you reply
          break;
      }
    }
  });
};

export const notificationAppOpenedListener = (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage | PnGcm
) => {
  //TO-DO
  //@ts-ignore
  const messageData: PnGcmData = remoteMessage?.data;
  conditionalNavigation(messageData);
};

const navigateToScreen = (stack: string, screen: string, params?: any) => {
  //TO-DO
  // const navigatorIsReady = navigationRef.isReady();
  // if (navigatorIsReady) {
  //         //TO-DO
  //     //@ts-ignore
  //   navigationRef.navigate(stack, {
  //     screen: screen,
  //     params: params,
  //   });
  // }
};

const conditionalNavigation = (data: PnGcmData) => {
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

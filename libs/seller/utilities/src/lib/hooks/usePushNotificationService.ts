import {
  MessagePayload,
  Messaging,
  getToken,
  onMessage,
} from 'firebase/messaging';
import { getConfigValue } from '@zonofi/common';
import { triggerToast } from '../push-notification-pop-up/push-notification-pop-up';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { Howl } from 'howler';

enum NotificationTypeEnum {
  REMINDER = 'REMINDER',
  TRANSACTION = 'TRANSACTION',
  CUSTOMERTHREAD = 'CUSTOMERTHREAD',
}

interface CustomMessagePayload {
  from: string;
  messageId: string;
  notification: CustomNotification;
  data: CustomData;
}

interface CustomNotification {
  title: string;
  body: string;
}

interface CustomData {
  eventType: string;
  entityName: string;
  suggestedOrderNumber: string;
  orderId: string;
  erpOrderNumber: string;
  generationType: string;
  appId: string;
  principalWorkspaceId: string;
  previousState: string;
  status: string;
  itemCount: string;
  totalWithTax: string;
  eventTimestamp: string;
  refOrderNumber: string;
  cfaId: string;
  inviteId: string;
  orderDate: string;
  notificationType: any;
  channelId: string;
  cId: string;
  poNumber: string;
  orderType: string;
}

export const usePushNotificationService = () => {
  const loggedInUserType = useGetLoggedInUserType();

  const playNotificationSound = () => {
    const sound = new Howl({
      src: [
        'https://zono-digital-qa-media.s3.ap-south-1.amazonaws.com/audio/notification.mp3',
      ], // Replace with the correct URL
      volume: 1.0,
    });
    sound.play();
  };

  const getClientToken = async (messaging: Messaging) => {
    return getToken(messaging, {
      vapidKey: getConfigValue('FIREBASE_VAPID_KEY'),
    })
      .then((currentToken) => {
        if (currentToken) {
          console.log('current token for client: ', currentToken);
          return currentToken;
        } else {
          console.log(
            'No registration token available. Request permission to generate one.'
          );
          return null;
        }
      })
      .catch((err) => {
        console.log('An error occurred while retrieving token. ', err);
        // catch error while creating client token
        getToken(messaging, {
          vapidKey: getConfigValue('FIREBASE_VAPID_KEY'),
        }).then((retryToken) => {
          console.log('current token for client: ', retryToken);
          return retryToken;
        });
        return null;
      });
  };

  const addMessageListener = (messaging: Messaging) => {
    if (messaging) {
      onMessage(messaging, (payload: MessagePayload | CustomMessagePayload) => {
        console.log(payload);

        playNotificationSound();
        payload?.notification?.body &&
          payload?.notification?.title &&
          triggerToast({
            title: payload?.notification?.title,
            body: payload?.notification?.body,
            orderId: payload?.data?.orderId,
            inviteId: payload?.data?.inviteId,
            notificationType: payload?.data?.notificationType,
            channelId: payload?.data?.channelId || payload?.data?.cId,
            poFileId: payload?.data?.poNumber,
            orderType: payload?.data?.orderType,
          });
      });
    }
  };

  return {
    getClientToken,
    addMessageListener,
  };
};

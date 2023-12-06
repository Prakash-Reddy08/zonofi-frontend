import { Messaging, getToken, onMessage } from 'firebase/messaging';
import { ErrorVariants, getConfigValue } from '@zonofi/shared';
import { dispatch, showToast } from '@zonofi/seller-rtk-store';
import { triggerToast } from '@zonofi/seller-components';

export const usePushNotificationService = () => {
  const getClientToken = (messaging: Messaging) => {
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
        return null;
      });
  };

  const addMessageListener = (messaging: Messaging) => {
    if (messaging) {
      onMessage(messaging, (payload) => {
        console.log(payload);

        payload?.notification?.body &&
          payload?.notification?.title &&
          triggerToast({
            title: payload?.notification?.title,
            body: payload?.notification?.body,
          });
      });
    }
  };

  return {
    getClientToken,
    addMessageListener,
  };
};

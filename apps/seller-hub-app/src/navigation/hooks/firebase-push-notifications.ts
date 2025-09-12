import { useEffect, useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Messaging } from 'firebase/messaging';
import { usePushNotificationService } from '@zonofi/common/hooks/web-push-notification-service';
import {
  getIsAuthenticated,
  getSellerWorkspaceId,
  getUserAuthId,
  useAppSelector,
  useUpdateFCMTokenMutation,
} from '@zonofi/zono-money-store';
import { AppName, DevicePlatform } from '@zonofi/common/types/enum';
import {
  DisplayNotificationObject,
  SELLER_WEBAPP_ROUTES,
} from '@zonofi/seller-hub';

interface Props {
  displayNotificationSetup: (msg: string) => void;
}

export const useFirebasePushNotifications = ({
  displayNotificationSetup,
}: Props) => {
  const navigate = useNavigate();

  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const workspace = useAppSelector(getSellerWorkspaceId);
  const [updateFCMToken] = useUpdateFCMTokenMutation();
  const userId = useAppSelector(getUserAuthId);
  const [isFirebaseReady, setIsFirebaseReady] = useState(false);

  const messagingRef = useRef<Messaging | null>(null);
  const fcmTokenRef = useRef<string | null>(null);

  // Display custom notification
  const displayNotification = useCallback(
    (payload: {
      title: string;
      body: string;
      [key: string]: string | undefined;
    }) => {
      if (Notification.permission !== 'granted') return;

      displayNotificationSetup(payload.body);

      const notification = new Notification(payload.title, {
        body: payload.body,
        data: payload,
      });

      notification.onclick = () => {
        window.focus();
        handleNotificationClick(
          payload as unknown as DisplayNotificationObject
        );
        notification.close();
      };

      setTimeout(() => {
        notification.close();
        displayNotificationSetup('');
      }, 5000);
    },
    []
  );

  // Handle notification click
  const handleNotificationClick = useCallback(
    (data: DisplayNotificationObject) => {
      if (data.type === 'conversation_assignment') {
        console.log('Notification clicked:', data);
      }
      navigate(
        `${SELLER_WEBAPP_ROUTES.CONVERSATION_LIST}/${data.conversationId}`
      );
      console.log(
        'Navigating to:',
        `${SELLER_WEBAPP_ROUTES.CONVERSATION_LIST}/${data.conversationId}`
      );
    },
    [navigate]
  );

  const { addMessageListener, getClientToken } = usePushNotificationService({
    displayNotification,
  });

  const updateFCM = useCallback(
    async (fcmToken: string) => {
      if (!workspace) return;
      await updateFCMToken({
        appName: AppName.SELLER,
        token: fcmToken,
        userId: userId,
        devicePlatform: DevicePlatform.WEB,
        sellerWorkspaceId: workspace,
      });
    },
    [updateFCMToken, userId, workspace]
  );

  // Initialize Firebase Messaging safely
  const initializeFirebase = useCallback(async () => {
    if (typeof window === 'undefined') return; // Skip SSR

    try {
      const messaging = globalThis.sellerHubFirebaseMessaging;

      if (!messaging) {
        console.warn('Firebase messaging initialization failed');
        return;
      }

      messagingRef.current = messaging;

      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        console.log('Notification permission not granted');
        return;
      }

      const fcmToken = await getClientToken(messaging);
      if (fcmToken) {
        fcmTokenRef.current = fcmToken;
        await updateFCM(fcmToken);
      }

      addMessageListener(messaging);
    } catch (error) {
      console.error('Firebase initialization failed:', error);
      throw error;
    }
  }, [getClientToken, addMessageListener, updateFCM]);

  // Check if Firebase is ready
  useEffect(() => {
    const checkFirebaseReady = () => {
      if (globalThis.sellerHubFirebaseMessaging) {
        setIsFirebaseReady(true);
      } else {
        setTimeout(checkFirebaseReady, 100);
      }
    };

    checkFirebaseReady();
  }, []);

  // Initialize when user is authenticated
  useEffect(() => {
    if (isAuthenticated && workspace && isFirebaseReady) {
      initializeFirebase();
    }
  }, [isAuthenticated, workspace, isFirebaseReady]);

  // Cleanup on logout
  useEffect(() => {
    if (!isAuthenticated && fcmTokenRef.current) {
      updateFCM('');
      fcmTokenRef.current = null;
    }
  }, [isAuthenticated, updateFCM]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (fcmTokenRef.current) {
        const token = fcmTokenRef.current;
        fcmTokenRef.current = null;
        // Schedule async clear safely after unmount
        setTimeout(() => {
          updateFCM(token ? '' : '');
        }, 0);
      }
    };
  }, [updateFCM]);

  // Listen for messages from service worker
  useEffect(() => {
    const handleServiceWorkerMessage = (event: MessageEvent) => {
      if (event.data?.type === 'NOTIFICATION_CLICK') {
        console.log(
          'Notification clicked - received data:',
          event.data.payload
        );

        const notificationData = event.data.payload;

        handleNotificationClick(
          notificationData?.data as DisplayNotificationObject
        );
      }
    };

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener(
        'message',
        handleServiceWorkerMessage
      );
    }

    return () => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener(
          'message',
          handleServiceWorkerMessage
        );
      }
    };
  }, []);
};

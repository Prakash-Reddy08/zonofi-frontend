import { useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Messaging } from 'firebase/messaging';
import { usePushNotificationService } from '@zonofi/common/hooks/web-push-notification-service';
import {
  getIsAuthenticated,
  getSellerWorkspaceId,
  getToken,
  getUserAuthId,
  useAppSelector,
  useUpdateFCMTokenMutation,
} from '@zonofi/zono-money-store';
import { AppName, DevicePlatform } from '@zonofi/common/types/enum';
import { getFirebaseMessaging } from '../../firebase';

export const useFirebasePushNotifications = () => {
  const navigate = useNavigate();

  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const token = useAppSelector(getToken);
  const workspace = useAppSelector(getSellerWorkspaceId);
  const [updateFCMToken] = useUpdateFCMTokenMutation();
  const userId = useAppSelector(getUserAuthId);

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

      const notification = new Notification(payload.title, {
        body: payload.body,
        icon: '/favicon.ico',
        badge: '/badge-72x72.png',
        tag: 'seller-notification',
        requireInteraction: false,
        data: payload,
      });

      notification.onclick = () => {
        window.focus();
        handleNotificationClick(payload);
        notification.close();
      };

      setTimeout(() => notification.close(), 5000);
    },
    []
  );

  // Handle notification click
  const handleNotificationClick = useCallback(
    (data: { [key: string]: string | undefined }) => {
      // Navigate based on notification data
      // Example: navigate(`${ROUTES.ORDER_DETAILS}/${data.entityId}`);
      console.log('Notification clicked:', data);
    },
    [navigate]
  );

  const { addMessageListener, getClientToken } = usePushNotificationService({
    displayNotification,
  });

  // Send FCM token to backend
  const sendTokenToBackend = useCallback(
    async (fcmToken: string) => {
      if (!token || !workspace) return;

      await updateFCMToken({
        appName: AppName.SELLER,
        token: fcmToken,
        userId: userId,
        devicePlatform: DevicePlatform.WEB,
        sellerWorkspaceId: workspace,
      });
    },
    [token, workspace, updateFCMToken, userId]
  );

  // Remove FCM token on logout/unmount
  const removeTokenFromBackend = useCallback(async () => {
    if (!token || !workspace || !fcmTokenRef.current) return;

    await updateFCMToken({
      appName: AppName.SELLER,
      token: '',
      userId: userId,
      devicePlatform: DevicePlatform.WEB,
      sellerWorkspaceId: workspace,
    });

    fcmTokenRef.current = null;
  }, [token, workspace, updateFCMToken, userId]);

  // Initialize Firebase Messaging safely
  const initializeFirebase = useCallback(async () => {
    if (typeof window === 'undefined') return; // Skip SSR

    try {
      // Initialize Firebase messaging with service worker
      const messaging = await getFirebaseMessaging();
      if (!messaging) {
        console.warn('Firebase messaging initialization failed');
        return;
      }

      messagingRef.current = messaging;

      // Request notification permission if needed
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        console.log('Notification permission not granted');
        return;
      }

      // Get FCM token
      const fcmToken = await getClientToken(messaging);
      console.log({ fcmToken: fcmToken ?? 'not-found' });
      if (fcmToken) {
        fcmTokenRef.current = fcmToken;
        await sendTokenToBackend(fcmToken);
      }

      // Listen for foreground messages
      addMessageListener(messaging);
    } catch (error) {
      console.error('Firebase initialization failed:', error);
      throw error; // Propagate error for debugging
    }
  }, [getClientToken, addMessageListener, sendTokenToBackend]);

  // Initialize when user is authenticated
  useEffect(() => {
    if (isAuthenticated && workspace && token) {
      initializeFirebase();
    }
  }, [isAuthenticated, workspace, token, initializeFirebase]);

  // Cleanup on logout
  useEffect(() => {
    if (!isAuthenticated && fcmTokenRef.current) {
      removeTokenFromBackend();
    }
  }, [isAuthenticated, removeTokenFromBackend]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (fcmTokenRef.current && token) {
        removeTokenFromBackend();
      }
    };
  }, [token, removeTokenFromBackend]);

  return {
    messaging: messagingRef.current,
    fcmToken: fcmTokenRef.current,
  };
};

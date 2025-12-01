// src/app/version-update-listener.tsx
import { useEffect, useRef } from 'react';
import { useNotificationToast } from '@zonofi/seller-hub';
import { APP_VERSION } from '../app-version';

const ACKED_SW_VERSION_KEY = 'field_ops_last_acked_sw_version';

export function VersionUpdateListener() {
  const { onShowToast, onCloseToast } = useNotificationToast();
  const hasShownRef = useRef(false);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    const maybeShowToast = (swVersion?: string) => {
      console.log(
        '[VersionUpdateListener] swVersion from SW vs APP_VERSION (bundle):',
        { swVersion, APP_VERSION }
      );
      if (!swVersion) return;

      // If SW and bundle match, nothing to do
      if (swVersion === APP_VERSION) {
        return;
      }

      // If user already acknowledged this SW version, don't spam them again
      const lastAcked = localStorage.getItem(ACKED_SW_VERSION_KEY);
      if (lastAcked === swVersion) {
        console.log(
          '[VersionUpdateListener] SW version already acknowledged, skipping toast'
        );
        return;
      }

      // Avoid duplicate toasts within a single page session
      if (hasShownRef.current) {
        return;
      }
      hasShownRef.current = true;

      onShowToast({
        title: 'New version available',
        body: 'Tap to refresh.',
        onPress: () => {
          // Mark this SW version as acknowledged before reloading
          localStorage.setItem(ACKED_SW_VERSION_KEY, swVersion);
          onCloseToast();
          window.location.reload();
        },
      });
    };

    const messageHandler = (event: MessageEvent) => {
      if (event.data?.type === 'NEW_VERSION_READY') {
        console.log('[VersionUpdateListener] NEW_VERSION_READY:', event.data);
        maybeShowToast(event.data.version);
      }
    };

    navigator.serviceWorker.addEventListener('message', messageHandler);

    // On mount, ask the active SW (if any) which version it is
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: 'REQUEST_VERSION',
      });
    }

    return () => {
      navigator.serviceWorker.removeEventListener('message', messageHandler);
    };
  }, [onShowToast, onCloseToast]);

  return null;
}

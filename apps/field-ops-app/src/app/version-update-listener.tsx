import { useEffect } from 'react';
import { useNotificationToast } from '@zonofi/seller-hub';

const VERSION_STORAGE_KEY = 'field_ops_app_version';

export function VersionUpdateListener() {
  const { onShowToast } = useNotificationToast();

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    const handler = (event: MessageEvent) => {
      if (!event.data || event.data.type !== 'NEW_VERSION_READY') return;

      const newVersion = event.data.version as string | undefined;
      if (!newVersion) return;

      const storedVersion = localStorage.getItem(VERSION_STORAGE_KEY);

      // First install: store version, no toast
      if (!storedVersion) {
        localStorage.setItem(VERSION_STORAGE_KEY, newVersion);
        return;
      }

      // Same version → ignore
      if (storedVersion === newVersion) return;

      // Version changed → store and notify user
      localStorage.setItem(VERSION_STORAGE_KEY, newVersion);

      onShowToast({
        title: 'New version available',
        body: 'A newer version of the app is available. Please refresh to update.',
      });
    };

    navigator.serviceWorker.addEventListener('message', handler);

    return () => {
      navigator.serviceWorker.removeEventListener('message', handler);
    };
  }, [onShowToast]);

  // No UI; just side effects
  return null;
}

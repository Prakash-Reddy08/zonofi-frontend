import {
  dispatch,
  syncError,
  syncStart,
  syncSuccess,
} from '@zonofi/zono-money-store';
import { offlineQueue } from './offline-queue';

export const hydrateOfflineQueue = async () => {
  await offlineQueue.hydrate();
};

export const syncOfflineQueue = async () => {
  dispatch(syncStart());

  try {
    await offlineQueue.sync();
    await hydrateOfflineQueue();
    dispatch(syncSuccess());
  } catch (e: any) {
    await hydrateOfflineQueue();
    dispatch(
      syncError(
        e.message ?? e.data.message ?? 'Something went wrong during sync!!!'
      )
    );
    throw e;
  }
};

import {
  dispatch,
  syncError,
  syncStart,
  syncSuccess,
} from '@zonofi/zono-money-store';
import { offlineQueue } from './offline-queue';

const offlineQueueInstance = offlineQueue;

export const hydrateOfflineQueue = async () => {
  await offlineQueueInstance.hydrate();
};

export const syncOfflineQueue = async () => {
  dispatch(syncStart());

  try {
    await hydrateOfflineQueue();
    await offlineQueueInstance.syncInParallel();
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

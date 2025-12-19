import {
  dispatch,
  setLength,
  syncError,
  syncStart,
  syncSuccess,
} from '@zonofi/zono-money-store';
import { offlineQueue } from './offline-queue';

export const hydrateOfflineQueue = async () => {
  await offlineQueue.hydrate();
  dispatch(setLength(offlineQueue.getSnapshot().length));
};

export const syncOfflineQueue = async () => {
  dispatch(syncStart());

  try {
    await offlineQueue.sync();
    dispatch(setLength(0));
    dispatch(syncSuccess());
  } catch (e: any) {
    dispatch(setLength(offlineQueue.getSnapshot().length));
    dispatch(syncError(e.message));
    throw e;
  }
};

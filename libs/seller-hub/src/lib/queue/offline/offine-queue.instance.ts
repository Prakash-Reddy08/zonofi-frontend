import { OfflineQueue } from './offline-queue';
import {
  executeOrQueueTask,
  ExecuteOrQueueTaskInput,
  hydrateOfflineQueue,
  syncOfflineQueue,
} from './queue-actions';

export const offlineQueue = new OfflineQueue();

export const hydrateQueue = () => hydrateOfflineQueue(offlineQueue);
export const syncQueue = () => syncOfflineQueue(offlineQueue);
export const triggerTask = <T extends ExecuteOrQueueTaskInput['type']>(
  isOnline: boolean,
  input: ExecuteOrQueueTaskInput<T>
) => executeOrQueueTask(isOnline, offlineQueue, input);

import {
  dispatch,
  setLength,
  syncError,
  syncStart,
  syncSuccess,
} from '@zonofi/zono-money-store';
import { OfflineQueue } from './offline-queue';
import {
  OfflineTaskPayloadMap,
  OfflineTaskType,
  TaskCustomerMetaData,
} from './types';
import { getTaskHandler } from './task-registry';

export const hydrateOfflineQueue = (queue: OfflineQueue) => {
  dispatch(setLength(queue.getSnapshot().length));
};

export const syncOfflineQueue = (queue: OfflineQueue) => {
  dispatch(syncStart());

  try {
    queue.sync();
    dispatch(setLength(0));
    dispatch(syncSuccess());
  } catch (e: any) {
    dispatch(setLength(queue.getSnapshot().length));
    dispatch(syncError(e.message));
    throw e;
  }
};

export interface ExecuteOrQueueTaskInput<
  T extends OfflineTaskType = OfflineTaskType,
> {
  type: T;
  entityKey: string;
  payload: OfflineTaskPayloadMap[T];
  customer: TaskCustomerMetaData;
  onSuccess?: () => void;
}

export async function executeOrQueueTask<
  T extends ExecuteOrQueueTaskInput['type'],
>(
  queue: OfflineQueue,
  { type, entityKey, payload, customer, onSuccess }: ExecuteOrQueueTaskInput<T>
): Promise<void> {
  const isOnline = navigator.onLine;

  if (!isOnline) {
    await queue.enqueueOrUpdate(type, entityKey, customer, () => payload);
    return;
  } else {
    try {
      const handler = getTaskHandler(type);

      await handler(
        payload as any,
        {
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          ...customer,
        },
        {}
      );

      if (onSuccess) {
        onSuccess();
      }
    } catch (e) {}
  }
}

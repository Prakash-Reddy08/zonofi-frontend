import {
  dispatch,
  OfflineCurrentCustomerMetadata,
  setLength,
  syncError,
  syncStart,
  syncSuccess,
} from '@zonofi/zono-money-store';
import { OfflineQueue } from './offline-queue';
import {
  OfflineTaskPayloadMap,
  OfflineTaskResultMap,
  OfflineTaskType,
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
  payload: OfflineTaskPayloadMap[T];
  customer?: OfflineCurrentCustomerMetadata;
  onSuccess?: (data?: OfflineTaskResultMap[T]) => void;
  onError?: (err?: unknown) => void;
  updater?: (
    prev: OfflineTaskPayloadMap[T] | undefined
  ) => OfflineTaskPayloadMap[T];
}

export async function executeOrQueueTask<
  T extends ExecuteOrQueueTaskInput['type'],
>(
  isOnline: boolean,
  queue: OfflineQueue,
  {
    type,
    payload,
    customer,
    onSuccess,
    onError,
    updater,
  }: ExecuteOrQueueTaskInput<T>
): Promise<void> {
  const updaterFn = updater ?? (() => payload);

  if (!isOnline) {
    await queue.enqueueOrUpdate(type, updaterFn, customer);
    onSuccess?.();
    return;
  } else {
    try {
      const handler = getTaskHandler(type);

      const result = await handler(
        payload as any,
        {
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          ...customer,
        },
        {}
      );

      onSuccess?.(result);
    } catch (e) {
      console.error(e);
      onError?.(e);
    }
  }
}

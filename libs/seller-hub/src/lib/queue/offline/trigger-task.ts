import { OfflineCurrentCustomerMetadata } from '@zonofi/zono-money-store';
import {
  OfflineTaskPayloadMap,
  OfflineTaskResultMap,
  OfflineTaskType,
} from './types';
import { getTaskHandler } from './task-registry';
import { offlineQueue } from './offline-queue';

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

export async function triggerTask<T extends ExecuteOrQueueTaskInput['type']>(
  isOnline: boolean,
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
    await offlineQueue.enqueueOrUpdate(type, updaterFn, customer);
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

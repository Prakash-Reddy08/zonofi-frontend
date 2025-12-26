import { loadQueue, saveQueue } from './offline-queue.storage';
import { getTaskHandler } from './task-registry';
import {
  OfflineCurrentCustomerMetadata,
  PersistedTask,
  OfflineTaskType,
  OfflineExecutionContext,
  OfflineTaskPayloadMap,
} from '@zonofi/zono-money-store';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class OfflineQueue {
  private queue: PersistedTask[] = [];
  private context: OfflineExecutionContext = {};
  private running = false;

  async hydrate() {
    const persisted = await loadQueue();
    this.queue = persisted.queue;
    this.context = persisted.context;
  }

  async enqueueOrUpdate<T extends OfflineTaskType>(
    type: T,
    entityKey: string,
    updater: (
      prev: OfflineTaskPayloadMap[T] | undefined
    ) => OfflineTaskPayloadMap[T],
    customer?: OfflineCurrentCustomerMetadata
  ) {
    const task = this.queue.find(
      (t) => t.type === type && t.entityKey === entityKey
    );

    if (task) {
      task.payload = updater(task.payload as OfflineTaskPayloadMap[T]);
      task.retries = 0;
    } else {
      this.queue.push({
        id: Date.now().toString(),
        type,
        entityKey,
        customerMetadata: customer,
        payload: updater(undefined),
        retries: 0,
        timestamp: Date.now(),
      });
    }

    await this.persist();
  }

  updateTaskById<T extends OfflineTaskType>(
    id: string,
    payload: OfflineTaskPayloadMap[T]
  ) {
    const task = this.queue.find((t): t is PersistedTask<T> => t.id === id);
    if (!task) return;

    task.payload = payload;
    task.retries = 0;
    this.persist();
  }

  async removeTaskById(id: string) {
    if (this.running && this.queue[0]?.id === id) {
      throw new Error('Cannot remove task currently being processed');
    }

    const index = this.queue.findIndex((t) => t.id === id);
    if (index === -1) return false;

    this.queue.splice(index, 1);
    await this.persist();
    return true;
  }

  async sync() {
    if (this.running) return;
    this.running = true;

    while (this.queue.length > 0) {
      const task = this.queue[0];

      try {
        const handler = getTaskHandler<typeof task.type>(task.type);

        const meta = {
          id: task.id,
          timestamp: task.timestamp,
          ...(task.customerMetadata ?? {}),
        };

        await handler(task.payload as any, meta, this.context);

        this.queue.shift();
        await this.persist();
        const delay = Math.min(1000 * 2 ** task.retries, 5000);
        await sleep(delay);
      } catch (e) {
        task.retries += 1;
        await this.persist();

        this.running = false;

        throw e;
      }
    }

    this.running = false;
  }

  getSnapshot() {
    return [...this.queue];
  }

  getSize() {
    return this.queue.length;
  }

  private async persist() {
    await saveQueue({
      queue: this.queue,
      context: this.context,
    });
  }
}

export const offlineQueue = new OfflineQueue();

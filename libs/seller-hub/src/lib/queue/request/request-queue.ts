import { GenericQueue } from '../generic/generic-queue';

export enum RequestPriority {
  HIGH = 'high',
  LOW = 'low',
}

interface RequestItem<T> {
  id?: string;
  dedupeKey?: string;
  payload: () => Promise<T>;
  priority: RequestPriority;
  resolve: (value: T) => void;
  reject: (reason?: unknown) => void;
  canceled?: boolean;
}

class RequestQueue extends GenericQueue<() => Promise<any>> {
  private runningCount = 0;
  private runningTasks = new Map<string, AbortController>();
  private dedupeMap = new Map<string, Promise<any>>();

  constructor(private maxConcurrency = 4) {
    super();
  }

  enqueueRequest<T>(
    task: (signal?: AbortSignal) => Promise<T>,
    options: {
      priority?: RequestPriority;
      id?: string;
      dedupeKey?: string;
    } = {}
  ): Promise<T> {
    const { priority = RequestPriority.LOW, id, dedupeKey } = options;

    if (dedupeKey && this.dedupeMap.has(dedupeKey)) {
      return this.dedupeMap.get(dedupeKey)!;
    }

    let resolveFn!: (value: T) => void;
    let rejectFn!: (reason?: unknown) => void;

    const promise = new Promise<T>((resolve, reject) => {
      resolveFn = resolve;
      rejectFn = reject;
    });

    if (dedupeKey) {
      this.dedupeMap.set(dedupeKey, promise);
    }

    const item: RequestItem<T> = {
      id,
      dedupeKey,
      payload: task,
      priority,
      resolve: resolveFn,
      reject: rejectFn,
    };

    if (priority === RequestPriority.HIGH) {
      this.queue.unshift(item as any);
    } else {
      this.queue.push(item as any);
    }

    this.onEnqueue();
    return promise;
  }

  cancelTaskById(id: string) {
    this.queue.forEach((item) => {
      if ((item as any).id === id) {
        (item as any).canceled = true;
      }
    });

    // cancel running task
    const controller = this.runningTasks.get(id);
    if (controller) {
      controller.abort();
      this.runningTasks.delete(id);
    }
  }

  protected onEnqueue() {
    this.runNext();
  }

  private runNext() {
    if (this.runningCount >= this.maxConcurrency) return;

    const item = this.dequeue() as RequestItem<any> | undefined;
    if (!item || item.canceled) return;

    this.runningCount++;

    item
      .payload()
      .then(item.resolve)
      .catch(item.reject)
      .finally(() => {
        if (item.id) {
          this.runningTasks.delete(item.id);
        }
        this.runningCount--;
        this.runNext();
      });
  }
}

export const customApiQueue = new RequestQueue(4);

export enum RequestPriority {
  HIGH = 'high',
  LOW = 'low',
}

export type QueueTask<T> = () => Promise<T>;

interface QueueItem<T> {
  task: QueueTask<T>;
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: unknown) => void;
  canceled?: boolean;
  id?: string;
}

interface EnqueueOptions {
  priority?: RequestPriority;
  id?: string;
}

class RequestQueue {
  private maxConcurrencyLimit: number;
  private running: number;
  private highPriorityQueue: Array<QueueItem<any>>;
  private lowPriorityQueue: Array<QueueItem<any>>;

  constructor(maxConcurrentLimit = 4) {
    this.maxConcurrencyLimit = maxConcurrentLimit;
    this.running = 0;
    this.highPriorityQueue = [];
    this.lowPriorityQueue = [];
  }

  async enQueue<T>(
    task: QueueTask<T>,
    options: EnqueueOptions = {}
  ): Promise<T> {
    const priority = options?.priority ?? RequestPriority.LOW;
    const id = options.id;

    return new Promise((resolve, reject) => {
      const item: QueueItem<T> = {
        id,
        task,
        resolve,
        reject,
        canceled: false,
      };
      if (priority === RequestPriority.HIGH) {
        this.highPriorityQueue.push(item);
      } else {
        this.lowPriorityQueue.push(item);
      }
      this.runNext();
    });
  }

  cancelTaskById(id: string) {
    this.lowPriorityQueue.forEach((item) => {
      if (item.id === id) {
        item.canceled = true;
      }
    });

    // Optional: also cancel in high queue (rarely needed)
    this.highPriorityQueue.forEach((item) => {
      if (item.id === id) {
        item.canceled = true;
      }
    });
  }

  /**
   * run the next available task based on prioirty
   */
  runNext() {
    if (this.running >= this.maxConcurrencyLimit) return;

    let next: QueueItem<any> | undefined =
      this.highPriorityQueue.shift() || this.lowPriorityQueue.shift();

    // Skip canceled items
    while (next && next.canceled) {
      next = this.highPriorityQueue.shift() || this.lowPriorityQueue.shift();
    }

    if (!next) return;

    this.running++;

    next
      .task()
      .then((res) => {
        next.resolve(res);
      })
      .catch((err) => {
        next.reject(err);
      })
      .finally(() => {
        this.running--;
        this.runNext();
      });
  }
}

export const customerProfileSummaryRequestQueue = new RequestQueue(4);

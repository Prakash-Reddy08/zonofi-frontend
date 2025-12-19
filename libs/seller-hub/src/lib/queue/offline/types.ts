import {
  OfflineCurrentCustomerMetadata,
  OfflineExecutionContext,
  PersistedTask,
} from '@zonofi/zono-money-store';

export interface PersistedOfflineQueue {
  queue: PersistedTask[];
  context: OfflineExecutionContext;
}

export interface OfflineTaskMeta
  extends Partial<OfflineCurrentCustomerMetadata> {
  id: string;
  timestamp: number;
}

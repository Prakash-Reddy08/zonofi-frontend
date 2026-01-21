import React, { Fragment } from 'react';
import {
  OfflineCurrentCustomerMetadata,
  OfflineTaskType,
  PersistedTask,
  TripCheckInLocation,
} from '@zonofi/zono-money-store';
import { CheckInCheckOutTask } from './check-in-check-out-card';
import { SyncTransactionCard } from './sync-transaction-card';

export type TaskItem = Omit<PersistedTask, 'customerMetadata'>;

interface SyncTaskItemCardProps {
  task: TaskItem | TaskItem[];
  customer: OfflineCurrentCustomerMetadata;
}

export const SyncTaskItemCard: React.FC<SyncTaskItemCardProps> = ({
  task,
  customer,
}) => {
  if (Array.isArray(task)) {
    return (
      <div className="transactions-list">
        {task.map((x, idx) => (
          <Fragment key={x.id}>
            <SyncTaskItemCard task={x} customer={customer} />
            {idx !== task.length - 1 && (
              <div className="transactions-list-divider" />
            )}
          </Fragment>
        ))}
      </div>
    );
  }

  switch (task.type) {
    case OfflineTaskType.CHECK_IN:
    case OfflineTaskType.CHECK_OUT:
      return (
        <CheckInCheckOutTask
          key={task.id}
          type={task.type}
          payload={task.payload as TripCheckInLocation}
          timestamp={task.timestamp}
        />
      );
    case OfflineTaskType.COLLECT_PAYMENT:
    case OfflineTaskType.PLACE_ORDER:
      return (
        <SyncTransactionCard
          type={task.type}
          customer={customer}
          payload={task.payload}
        />
      );
    default:
      return null;
  }
};

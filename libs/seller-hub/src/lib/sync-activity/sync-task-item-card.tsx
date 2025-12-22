import React, { Fragment } from 'react';
import {
  getCartByCustomer,
  OfflineTaskType,
  PersistedTask,
  store,
  TripCheckInLocation,
} from '@zonofi/zono-money-store';
import { getFormattedAmount } from '@zonofi/common';
import { CheckInCheckOutTask } from './check-in-check-out-card';
import { SyncTransactionCard } from './sync-transaction-card';

export type TaskItem = Omit<PersistedTask, 'customerMetadata'>;

interface SyncTaskItemCardProps {
  task: TaskItem | TaskItem[];
  customerId: string;
}

export const SyncTaskItemCard: React.FC<SyncTaskItemCardProps> = ({
  task,
  customerId,
}) => {
  const customerCart = getCartByCustomer(store.getState(), customerId);
  if (Array.isArray(task)) {
    return (
      <div className="transactions-list">
        {task.map((x, idx) => (
          <Fragment key={x.id}>
            <SyncTaskItemCard task={x} customerId={customerId} />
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
    case OfflineTaskType.PLACE_ORDER:
      return (
        <SyncTransactionCard
          type={OfflineTaskType.PLACE_ORDER}
          customerId={customerId}
          heading="Order #-"
          desc1={`${customerCart?.lines.length} SKUs`}
          desc2={`Order Amount: ${getFormattedAmount(
            customerCart?.lines?.reduce((acc, i) => {
              return acc + Number(i?.unitPrice) * (i?.quantity || 1);
            }, 0) || 0
          )}`}
        />
      );
    default:
      return null;
  }
};

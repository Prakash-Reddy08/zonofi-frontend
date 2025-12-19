import React from 'react';
import {
  OfflineTaskType,
  PersistedTask,
  TripCheckInLocation,
} from '@zonofi/zono-money-store';
import { SVGS } from '../assets';
import { displayDateTime } from '@zonofi/common';
import { CheckInCheckOutTask } from './check-in-check-out-card';

export type TaskItem = Omit<PersistedTask, 'customerMetadata'>;

interface SyncTaskItemCardProps {
  task: TaskItem | TaskItem[];
}

export const SyncTaskItemCard: React.FC<SyncTaskItemCardProps> = ({ task }) => {
  if (Array.isArray(task)) {
    return task.map((x) => <SyncTaskItemCard key={x.id} task={x} />);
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
    default:
      return null;
  }
};

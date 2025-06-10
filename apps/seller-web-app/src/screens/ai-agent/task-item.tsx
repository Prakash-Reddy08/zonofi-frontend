import { ZoSwitch } from '@zonofi/zo-components';
import React from 'react';

interface TaskItemProps {
  className?: string;
  title: string;
  description: string;
  state: boolean;
  toggleState: () => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  className,
  title,
  description,
  state,
  toggleState,
}) => {
  return (
    <div className={`agent-settings-item ${className}`}>
      <div className="agent-settings-content">
        <div className="primary-font-semibold seller-font-size-sub-heading">
          {title}
        </div>
        <div className="primary-font-regular seller-font-size-medium">
          {description}
        </div>
      </div>
      <ZoSwitch checked={state} onClick={toggleState} color="#2ABB7F" />
    </div>
  );
};

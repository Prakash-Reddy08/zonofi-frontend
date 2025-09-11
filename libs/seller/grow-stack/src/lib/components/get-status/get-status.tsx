import React from 'react';
import './get-status.scss';
import { getStatus } from '../../grow-customer-conversations/helpers';

interface GetStatusProps {
  status: string;
  isAssigned?: boolean;
}

export const GetStatus: React.FC<GetStatusProps> = ({
  status,
  isAssigned = false,
}) => {
  return (
    <div className="status">
      <div
        className={`status-icon ${
          status === 'Open' ? (isAssigned ? 'assigned' : 'open') : 'closed'
        }`}
      />
      <span
        className={`status-text-${
          status === 'Open'
            ? isAssigned
              ? 'assigned'
              : 'open'
            : status === 'Close'
              ? 'closed'
              : 'in-progress'
        }`}
      >
        {getStatus(status, isAssigned)}
      </span>
    </div>
  );
};

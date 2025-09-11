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
    <div className="status primary-font-regular seller-font-size-small">
      <div
        className={`status-icon ${
          status === 'Open'
            ? 'open'
            : status === 'Close'
            ? 'closed'
            : status === 'Assgined'
            ? 'assigned'
            : 'in-progress'
        }`}
      />
      <span
        className={`status-text-${
          status === 'Open'
            ? 'open'
            : status === 'Close'
            ? 'closed'
            : status === 'Assgined'
            ? 'assigned'
            : 'in-progress'
        }`}
      >
        {getStatus(status, isAssigned)}
      </span>
    </div>
  );
};

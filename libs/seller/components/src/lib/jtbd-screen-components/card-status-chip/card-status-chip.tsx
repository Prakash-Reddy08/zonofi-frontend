import React, { useCallback } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import './card-status-chip.scss';
import { JTBDStatus } from '@zonofi/seller-rtk-store';

interface CardStatusChipProps {
  status: JTBDStatus;
}

export const CardStatusChip = ({ status }: CardStatusChipProps) => {
  const renderChipText = useCallback((status: JTBDStatus) => {
    switch (status) {
      case 'completed':
        return { icon: SHARED_SVGS.SuccessTick, text: 'Completed' };
      case 'not-started':
        return { icon: SHARED_SVGS.ClickIcon, text: 'Not Started' };
      case 'in-progress':
        return {
          icon: SHARED_SVGS.FieldTypeTimeIcon,
          text: 'In Progress',
        };
      default:
        return { icon: '', text: '' };
    }
  }, []);

  return (
    <div className={`card-status-chip ${status}`}>
      <img
        src={renderChipText(status).icon}
        alt=""
        className="card-status-chip-icon"
      />
      <span className="card-status-chip-text primary-font-regular">
        {renderChipText(status).text}
      </span>
    </div>
  );
};

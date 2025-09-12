import React from 'react';
import { DualButton, GetString } from '@zonofi/zo-components';
import './assign-team-footer.scss';

interface AssignTeamFooterProps {
  selectedIds: string[];
  setSelectedIds: (ids: string[]) => void;
  handleAction: () => void;
  buttonLabel?: string;
  actionType?: 'Assign' | 'Remove';
}

export const AssignTeamFooter: React.FC<AssignTeamFooterProps> = ({
  selectedIds,
  setSelectedIds,
  handleAction,
  buttonLabel = 'Assign',
  actionType = 'Assign',
}) => {
  const isRemove = actionType === 'Remove';
  return (
    <div className="assign-team-footer">
      <div className="left">
        <GetString
          text={`${selectedIds.length} Team Members Selected`}
          fontColor="#fff"
          fontSize="14px"
        />
        <div
          onClick={() => setSelectedIds([])}
          style={{ marginLeft: 16, cursor: 'pointer' }}
        >
          <GetString
            text={'Clear Selection'}
            fontColor="#DD360C"
            fontSize="14px"
          />
        </div>
      </div>
      <DualButton
        primary={{
          text: buttonLabel,
          onClick: handleAction,
          disabled: false,
          backgroundColor: isRemove ? '#F7CFC5' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          fontColor: isRemove ? '#DD360C' : '#fff',
        }}
      />
    </div>
  );
};

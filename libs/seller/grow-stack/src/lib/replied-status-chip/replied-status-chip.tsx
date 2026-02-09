import React from 'react';
import './replied-status-chip.scss';

export const RepliedStatusChip = ({ isReplied }: { isReplied: boolean }) => {
  return (
    <span
      className={`replied-status-chip ${isReplied ? 'replied' : 'not-replied'}`}
    >
      {isReplied ? 'Replied' : 'Not Replied'}
    </span>
  );
};

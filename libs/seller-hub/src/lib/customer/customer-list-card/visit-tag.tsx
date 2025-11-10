import React from 'react';
import { ReactComponent as CheckInIcon } from '@zonofi/svg-icons/checkin-icon.svg';

export const VisitTag: React.FC<{
  status: 'PENDING' | 'VISITED';
}> = ({ status }) => {
  let color = '#1E855A';
  let text = 'Visited';

  if (status === 'PENDING') {
    color = '#9D2609';
    text = 'Pending';
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <CheckInIcon
        color={color}
        style={{
          width: 13,
          height: 13,
        }}
      />
      <span
        style={{
          color: color,
          fontSize: 10,
        }}
        className="font-regular"
      >
        {text}
      </span>
    </div>
  );
};

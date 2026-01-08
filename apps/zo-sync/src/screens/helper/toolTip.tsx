import React from 'react';
import Tooltip from '@mui/material/Tooltip';

interface ToolTipProps {
  title: string;
  children: React.ReactElement;
  placement?:
    | 'bottom'
    | 'left'
    | 'right'
    | 'top'
    | 'bottom-end'
    | 'bottom-start'
    | 'left-end'
    | 'left-start'
    | 'right-end'
    | 'right-start'
    | 'top-end'
    | 'top-start';
}

export const ToolTip: React.FC<ToolTipProps> = ({
  title,
  children,
  placement = 'top',
}) => {
  return (
    <Tooltip
      title={title}
      enterDelay={0}
      leaveDelay={0}
      arrow
      placement={placement}
    >
      {children}
    </Tooltip>
  );
};

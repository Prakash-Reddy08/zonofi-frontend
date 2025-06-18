import React from 'react';
import Tooltip from '@mui/material/Tooltip';

interface ToolTipProps {
  title: string;
  children: React.ReactElement;
}

export const ToolTip: React.FC<ToolTipProps> = ({ title, children }) => {
  return (
    <Tooltip title={title} enterDelay={0} leaveDelay={0} arrow>
      {children}
    </Tooltip>
  );
};

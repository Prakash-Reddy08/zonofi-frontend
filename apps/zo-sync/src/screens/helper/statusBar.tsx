import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import React from 'react';

interface LinearProgressWithLabelProps {
  value: number;
}

export const LinearProgressWithLabel: React.FC<
  LinearProgressWithLabelProps
> = ({ value }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
      <div style={{ width: '100%', marginRight: 8 }}>
        <LinearProgress variant="determinate" value={value} />
      </div>
      <div style={{ minWidth: 35 }}>
        <Typography variant="body2" color="text.secondary">
          {`${Math.round(value)}%`}
        </Typography>
      </div>
    </div>
  );
};

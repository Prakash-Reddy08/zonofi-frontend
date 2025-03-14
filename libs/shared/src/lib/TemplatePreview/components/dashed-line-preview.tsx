import { Box } from '@mui/system';
import React from 'react';

export const DashedLine = () => {
  const lineStyle = {
    width: '218px',
    height: '0px',
    border: '1px dashed #000000',
    marginBottom: '8px',
    marginTop: '8px',
  } as const;
  return <Box sx={lineStyle}></Box>;
};

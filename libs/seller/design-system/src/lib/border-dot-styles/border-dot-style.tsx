import React from 'react';
import { Box } from '@mui/material';

const BorderDotStyle: React.FC = () => {
  return (
    <div >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          my: 1,
        }}
      >
        {/* Left diamond */}
        <Box
          sx={{
            width: 6,
            height:6,
            backgroundColor: 'grey.400',
            transform: 'rotate(45deg)',
          }}
        />

        {/* Dashed line */}
        <Box
          sx={{
            flex: 1,
            borderBottom: '2px dashed lightgrey',
            mx: 1,
          }}
        />

        {/* Right diamond */}
        <Box
          sx={{
            width: 6,
            height: 6,
            backgroundColor: 'grey.400',
            transform: 'rotate(45deg)',
          }}
        />
      </Box>
    </div>
  );
};

export default BorderDotStyle;

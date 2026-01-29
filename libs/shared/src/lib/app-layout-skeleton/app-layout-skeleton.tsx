import { Box, Skeleton } from '@mui/material';
import React from 'react';

export const AppLayoutSkeleton: React.FC = () => {
  return (
    <Box
      display="flex"
      height="100vh"
      padding={'25px'}
      gap={'20px'}
      overflow={'hidden'}
    >
      {/* Left sidebar block */}
      <Skeleton
        variant="rounded"
        animation="pulse"
        width={80}
        height="auto"
        sx={{ borderRadius: '12px' }}
      />

      {/* Right screen block */}
      <Skeleton
        variant="rounded"
        animation="pulse"
        sx={{
          flex: 1,
          height: 'auto',
          borderRadius: '12px',
        }}
      />
    </Box>
  );
};

import { Skeleton } from '@mui/material';
import React from 'react';

export const HeaderSkeleton = () => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginLeft: '10px',
        }}
      >
        <Skeleton
          animation="wave"
          variant="text"
          sx={{ fontSize: 12, borderRadius: '16px' }}
          width={32}
        />
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          marginLeft: '10px',
        }}
      >
        <Skeleton
          animation="wave"
          variant="text"
          sx={{
            fontSize: 12,
            lineHeight: '20px',
            borderRadius: '5px',
          }}
          width={280}
        />
        <Skeleton
          animation="wave"
          variant="text"
          sx={{
            fontSize: 12,
            lineHeight: '20px',
            borderRadius: '5px',
          }}
          width={280}
        />
      </div>
    </div>
  );
};

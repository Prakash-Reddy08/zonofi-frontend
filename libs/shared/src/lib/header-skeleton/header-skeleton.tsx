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
      <Skeleton
        animation="wave"
        variant="circular"
        sx={{ borderRadius: '50%' }}
        width={32}
        height={32}
      />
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

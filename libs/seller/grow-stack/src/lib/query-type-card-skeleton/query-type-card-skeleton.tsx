import Skeleton from '@mui/material/Skeleton';
import React from 'react';
import './query-type-card-skeleton.scss';

export const QueryTypeCardSkeleton = () => {
  return (
    <div className="query-type-card-skeleton">
      <Skeleton width={'50px'} height={'50px'} variant="circular" />
      <Skeleton width={'100%'} height={'25px'} />
      <Skeleton width={'70%'} height={'25px'} />
      <Skeleton width={'50%'} height={'25px'} />
      <Skeleton width={'100%'} height={'25px'} />
      <Skeleton width={'100%'} height={'25px'} />
      <Skeleton width={'50%'} height={'25px'} />
    </div>
  );
};

import Skeleton from '@mui/material/Skeleton';
import React from 'react';
import './conversation-thread-card-skeleton.scss';

export const ConversationThreadCardSkeleton = () => {
  return (
    <div className="conversation-thread-card-skeleton">
      <div className="conversation-thread-card-skeleton-left">
        <Skeleton width={'70px'} height={'70px'} variant="circular" />
      </div>
      <div className="conversation-thread-card-skeleton-right">
        <Skeleton width={'100%'} />
        <Skeleton width={'50%'} />
        <Skeleton width={'70%'} />
      </div>
    </div>
  );
};

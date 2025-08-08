import Skeleton from '@mui/material/Skeleton';
import React from 'react';
import './list-skeleton.scss';

interface ListSkeletonProps {
  height?: number;
  className?: string;
}

export const ListSkeleton: React.FC<ListSkeletonProps> = ({
  height = 100,
  className = '',
}) => {
  return (
    <div className={`list-skeleton ${className}`}>
      {[...Array(8)].map((_, idx) => (
        <Skeleton
          key={idx}
          animation="wave"
          variant="rounded"
          height={height}
          style={{ borderRadius: 8 }}
          sx={{ bgcolor: '#d8d8d8' }}
        />
      ))}
    </div>
  );
};

import Skeleton from '@mui/material/Skeleton';
import React from 'react';
import './list-skeleton.scss';

export const ListSkeleton: React.FC = () => {
  return (
    <div className="list-skeleton">
      {[...Array(8)].map((_, idx) => (
        <Skeleton
          key={idx}
          animation="wave"
          variant="rounded"
          height={100}
          style={{ borderRadius: 8 }}
          sx={{ bgcolor: '#d8d8d8' }}
        />
      ))}
    </div>
  );
};

import { Skeleton } from '@mui/material';
import React from 'react';

export const ZoAiAnalysisSkeleton: React.FC = () => {
  return (
    <div>
      {Array.from(Array(4).keys()).map((i) => {
        return <Skeleton animation="wave" variant="text" width={350} />;
      })}
    </div>
  );
};

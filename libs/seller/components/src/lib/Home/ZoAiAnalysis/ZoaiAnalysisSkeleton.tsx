import { ChartSkeleton } from '@zonofi/shared';
import React from 'react';

export const ZoAiAnalysisSkeleton: React.FC = () => {
  return Array.from(Array(4).keys()).map((i) => {
    return (
      <div className="zo-ai-analysis-skeleton-loading">
        <ChartSkeleton />
      </div>
    );
  });
};

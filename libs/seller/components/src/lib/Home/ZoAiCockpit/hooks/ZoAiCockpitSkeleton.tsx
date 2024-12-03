import { ChartSkeleton } from '@zonofi/shared';
import React from 'react';

export const ZoAiCockpitSkeleton: React.FC = () => {
  return Array.from(Array(4).keys()).map((i) => {
    return (
      <div className="zo-ai-cockpit-skeleton-loading">
        <ChartSkeleton />
      </div>
    );
  });
};

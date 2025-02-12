import React from 'react';
import { ThreadsDashboardFilterCategory } from '../threads-dashboard-filter-category/threads-dashboard-filter-category';

interface ThreadsDashboardAllViewProps {}
export const ThreadsDashboardAllView: React.FC = () => {
  return (
    <>
      <ThreadsDashboardFilterCategory categoryName="Campaign" count={0}>
        <div></div>
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory categoryName="Order" count={0}>
        <div></div>
      </ThreadsDashboardFilterCategory>
    </>
  );
};

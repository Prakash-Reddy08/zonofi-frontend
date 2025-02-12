import React from 'react';
import { ThreadsDashboardFilterCategory } from '../threads-dashboard-filter-category/threads-dashboard-filter-category';
import { ThreadsDashboardCategoryThread } from '../threads-dashboard-category-thread/threads-dashboard-category-thread';

interface ThreadsDashboardAllViewProps {}
export const ThreadsDashboardAllView: React.FC = () => {
  return (
    <>
      <ThreadsDashboardFilterCategory categoryName="Campaign" count={232}>
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="Prakash Org"
        />
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="ABcd Ord"
        />
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="sadfsa Org"
        />
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="asrewe Org"
        />
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory categoryName="Order" count={99}>
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="Prakash Org"
        />
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory categoryName="Order" count={99}>
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="Prakash Org"
        />
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory categoryName="Order" count={99}>
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="Prakash Org"
        />
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory categoryName="Order" count={99}>
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="Prakash Org"
        />
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory categoryName="Order" count={99}>
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="Prakash Org"
        />
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory categoryName="Order" count={99}>
        <ThreadsDashboardCategoryThread
          categoryType="Campaign"
          channelName="Prakash Org"
        />
      </ThreadsDashboardFilterCategory>
    </>
  );
};

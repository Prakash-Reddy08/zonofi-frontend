import React from 'react';
import { ThreadsDashboardFilterCategory } from '../threads-dashboard-filter-category/threads-dashboard-filter-category';
import { ThreadsDashboardCategoryThread } from '../threads-dashboard-category-thread/threads-dashboard-category-thread';
import { FilterCategoryData, TabsCategories } from './model';

interface ThreadsDashboardAllViewProps {
  data: FilterCategoryData[TabsCategories.All];
}
export const ThreadsDashboardAllView: React.FC<
  ThreadsDashboardAllViewProps
> = ({ data }) => {
  const { campaign, order } = data;
  return (
    <>
      <ThreadsDashboardFilterCategory
        categoryName="Campaign"
        count={campaign.length}
      >
        {campaign.map((data) => (
          <ThreadsDashboardCategoryThread data={data} categoryType="Campaign" />
        ))}
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory categoryName="Order" count={order.length}>
        {order.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
    </>
  );
};

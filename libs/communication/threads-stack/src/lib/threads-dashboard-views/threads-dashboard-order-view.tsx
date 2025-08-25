import React from 'react';
import { ThreadsDashboardFilterCategory } from '../threads-dashboard-filter-category/threads-dashboard-filter-category';
import { ThreadsDashboardCategoryThread } from '../threads-dashboard-category-thread/threads-dashboard-category-thread';
import { FilterCategoryData, TabsCategories } from './model';

interface ThreadsDashboardOrderViewProps {
  data: FilterCategoryData[TabsCategories.Order];
}
export const ThreadsDashboardOrderView: React.FC<
  ThreadsDashboardOrderViewProps
> = ({ data }) => {
  const { accepted, billed, dispatched, draft, submitted } = data;
  return (
    <>
      <ThreadsDashboardFilterCategory categoryName="Draft" count={draft.length}>
        {draft.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory
        categoryName="Submitted"
        count={submitted.length}
      >
        {submitted.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory
        categoryName="Accepted"
        count={accepted.length}
      >
        {accepted.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory
        categoryName="Dispatched"
        count={dispatched.length}
      >
        {dispatched.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory
        categoryName="Billed"
        count={billed.length}
      >
        {billed.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
    </>
  );
};

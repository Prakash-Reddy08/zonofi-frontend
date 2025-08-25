import React from 'react';
import { GrowDashboardFilterCategory } from '../grow-dashboard-filter-category/grow-dashboard-filter-category';
import { GrowDashboardCategoryThread } from '../grow-dashboard-category-thread/grow-dashboard-category-thread';
import { FilterCategoryData, TabsCategories } from './model';

interface GrowDashboardOrderViewProps {
  data: FilterCategoryData[TabsCategories.Order];
}
export const GrowDashboardOrderView: React.FC<GrowDashboardOrderViewProps> = ({
  data,
}) => {
  const { accepted, billed, dispatched, draft, submitted } = data;
  return (
    <>
      <GrowDashboardFilterCategory categoryName="Draft" count={draft.length}>
        {draft.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardFilterCategory>
      <GrowDashboardFilterCategory
        categoryName="Submitted"
        count={submitted.length}
      >
        {submitted.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardFilterCategory>
      <GrowDashboardFilterCategory
        categoryName="Accepted"
        count={accepted.length}
      >
        {accepted.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardFilterCategory>
      <GrowDashboardFilterCategory
        categoryName="Dispatched"
        count={dispatched.length}
      >
        {dispatched.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardFilterCategory>
      <GrowDashboardFilterCategory categoryName="Billed" count={billed.length}>
        {billed.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardFilterCategory>
    </>
  );
};

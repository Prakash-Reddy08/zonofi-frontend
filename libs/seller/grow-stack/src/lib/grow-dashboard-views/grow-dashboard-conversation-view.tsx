import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { GrowDashboardCategoryItem } from '../grow-dashboard-category-thread/grow-dashboard-category-item';
import { FilterCategoryData, TabsCategories } from './model';

interface GrowDashboardConversationViewProps {}
export const GrowDashboardConversationView: React.FC<
  GrowDashboardConversationViewProps
> = () => {
  return (
    <>
      <GrowDashboardCategoryContainer categoryName="Draft" count={0}>
        {/* {draft.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Submitted" count={0}>
        {/* {submitted.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Accepted" count={0}>
        {/* {accepted.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Dispatched" count={0}>
        {/* {dispatched.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Billed" count={0}>
        {/* {billed.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
    </>
  );
};

import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { GrowDashboardCategoryItem } from '../grow-dashboard-category-thread/grow-dashboard-category-item';
import { FilterCategoryData, TabsCategories } from './model';

interface GrowDashboardMarketingViewProps {}
export const GrowDashboardMarketingView: React.FC<
  GrowDashboardMarketingViewProps
> = () => {
  // const { engaged, impression, ordered, seen, sent } = data;
  return (
    <>
      <GrowDashboardCategoryContainer categoryName="Sent" count={0}>
        {/* {sent.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Seen" count={0}>
        {/* {seen.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Engaged" count={0}>
        {/* {engaged.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Impression" count={0}>
        {/* {impression.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Ordered" count={0}>
        {/* {ordered.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
    </>
  );
};

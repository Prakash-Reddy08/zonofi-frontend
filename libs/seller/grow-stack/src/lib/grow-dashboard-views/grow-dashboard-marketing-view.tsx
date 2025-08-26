import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { GrowDashboardCategoryThread } from '../grow-dashboard-category-thread/grow-dashboard-category-thread';
import { FilterCategoryData, TabsCategories } from './model';

interface GrowDashboardMarketingViewProps {
  data: FilterCategoryData[TabsCategories.Marketing];
}
export const GrowDashboardMarketingView: React.FC<
  GrowDashboardMarketingViewProps
> = ({ data }) => {
  const { engaged, impression, ordered, seen, sent } = data;
  return (
    <>
      <GrowDashboardCategoryContainer categoryName="Sent" count={sent.length}>
        {sent.map((data) => (
          <GrowDashboardCategoryThread data={data} categoryType="Campaign" />
        ))}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Seen" count={seen.length}>
        {seen.map((data) => (
          <GrowDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer
        categoryName="Engaged"
        count={engaged.length}
      >
        {engaged.map((data) => (
          <GrowDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer
        categoryName="Impression"
        count={impression.length}
      >
        {impression.map((data) => (
          <GrowDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer
        categoryName="Ordered"
        count={ordered.length}
      >
        {ordered.map((data) => (
          <GrowDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
    </>
  );
};

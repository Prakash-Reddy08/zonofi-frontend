import React from 'react';
import { GrowDashboardFilterCategory } from '../grow-dashboard-filter-category/grow-dashboard-filter-category';
import { GrowDashboardCategoryThread } from '../grow-dashboard-category-thread/grow-dashboard-category-thread';
import { FilterCategoryData, TabsCategories } from './model';

interface GrowDashboardCampaignViewProps {
  data: FilterCategoryData[TabsCategories.Campaign];
}
export const GrowDashboardCampaignView: React.FC<
  GrowDashboardCampaignViewProps
> = ({ data }) => {
  const { engaged, impression, ordered, seen, sent } = data;
  return (
    <>
      <GrowDashboardFilterCategory categoryName="Sent" count={sent.length}>
        {sent.map((data) => (
          <GrowDashboardCategoryThread data={data} categoryType="Campaign" />
        ))}
      </GrowDashboardFilterCategory>
      <GrowDashboardFilterCategory categoryName="Seen" count={seen.length}>
        {seen.map((data) => (
          <GrowDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </GrowDashboardFilterCategory>
      <GrowDashboardFilterCategory
        categoryName="Engaged"
        count={engaged.length}
      >
        {engaged.map((data) => (
          <GrowDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </GrowDashboardFilterCategory>
      <GrowDashboardFilterCategory
        categoryName="Impression"
        count={impression.length}
      >
        {impression.map((data) => (
          <GrowDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </GrowDashboardFilterCategory>
      <GrowDashboardFilterCategory
        categoryName="Ordered"
        count={ordered.length}
      >
        {ordered.map((data) => (
          <GrowDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </GrowDashboardFilterCategory>
    </>
  );
};

import React from 'react';
import { ThreadsDashboardFilterCategory } from '../threads-dashboard-filter-category/threads-dashboard-filter-category';
import { ThreadsDashboardCategoryThread } from '../threads-dashboard-category-thread/threads-dashboard-category-thread';
import { FilterCategoryData, TabsCategories } from './model';

interface ThreadsDashboardCampaignViewProps {
  data: FilterCategoryData[TabsCategories.Campaign];
}
export const ThreadsDashboardCampaignView: React.FC<
  ThreadsDashboardCampaignViewProps
> = ({ data }) => {
  const { engaged, impression, ordered, seen, sent } = data;
  return (
    <>
      <ThreadsDashboardFilterCategory categoryName="Sent" count={sent.length}>
        {sent.map((data) => (
          <ThreadsDashboardCategoryThread data={data} categoryType="Campaign" />
        ))}
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory categoryName="Seen" count={seen.length}>
        {seen.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory
        categoryName="Engaged"
        count={engaged.length}
      >
        {engaged.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory
        categoryName="Impression"
        count={impression.length}
      >
        {impression.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
      <ThreadsDashboardFilterCategory
        categoryName="Ordered"
        count={ordered.length}
      >
        {ordered.map((data) => (
          <ThreadsDashboardCategoryThread categoryType="Campaign" data={data} />
        ))}
      </ThreadsDashboardFilterCategory>
    </>
  );
};

import React from 'react';
import { GrowDashboardFilterCategory } from '../grow-dashboard-filter-category/grow-dashboard-filter-category';
import { GrowDashboardCategoryThread } from '../grow-dashboard-category-thread/grow-dashboard-category-thread';
import { FilterCategoryData, TabsCategories } from './model';

interface GrowDashboardAllViewProps {
  data: FilterCategoryData[TabsCategories.All];
}
export const GrowDashboardAllView: React.FC<GrowDashboardAllViewProps> = ({
  data,
}) => {
  const { campaign, order } = data;
  return (
    <>
      <GrowDashboardFilterCategory
        categoryName="Campaign"
        count={campaign.length}
      >
        {campaign.map((data) => (
          <GrowDashboardCategoryThread data={data} categoryType="Campaign" />
        ))}
      </GrowDashboardFilterCategory>
      <GrowDashboardFilterCategory categoryName="Order" count={order.length}>
        {order.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardFilterCategory>
    </>
  );
};

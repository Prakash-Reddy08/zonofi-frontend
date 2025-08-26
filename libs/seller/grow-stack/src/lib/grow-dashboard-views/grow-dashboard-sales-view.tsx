import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { GrowDashboardCategoryThread } from '../grow-dashboard-category-thread/grow-dashboard-category-thread';
import { FilterCategoryData, TabsCategories } from './model';

interface GrowDashboardSalesViewProps {
  data: FilterCategoryData[TabsCategories.Sales];
}
export const GrowDashboardSalesView: React.FC<GrowDashboardSalesViewProps> = ({
  data,
}) => {
  const { campaign, order } = data;
  return (
    <>
      <GrowDashboardCategoryContainer
        categoryName="Campaign"
        count={campaign.length}
      >
        {campaign.map((data) => (
          <GrowDashboardCategoryThread data={data} categoryType="Campaign" />
        ))}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Order" count={order.length}>
        {order.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
    </>
  );
};

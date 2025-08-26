import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardSalesView } from '../hooks/use-grow-dashboard-sales-view';
import { GrowDashboardCategoryItem } from '../grow-dashboard-category-thread/grow-dashboard-category-item';

interface GrowDashboardSalesViewProps {}
export const GrowDashboardSalesView: React.FC<
  GrowDashboardSalesViewProps
> = () => {
  const {} = useGrowDashboardSalesView();
  return (
    <>
      <GrowDashboardCategoryContainer categoryName="Campaign" count={0}>
        <GrowDashboardCategoryItem />
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer categoryName="Order" count={0}>
        {/* {order.map((data) => (
          <GrowDashboardCategoryItem data={data} />
        ))} */}
      </GrowDashboardCategoryContainer>
    </>
  );
};

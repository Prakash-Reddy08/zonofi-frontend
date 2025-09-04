import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardSalesView } from '../hooks/use-grow-dashboard-sales-view';
import { GrowDashboardCategoryItem } from '../grow-dashboard-category-thread/grow-dashboard-category-item';

interface GrowDashboardSalesViewProps {
  id: string;
}
export const GrowDashboardSalesView: React.FC<GrowDashboardSalesViewProps> = ({
  id,
}) => {
  const { getSalesGroupAPIResponse } = useGrowDashboardSalesView({ id });
  return getSalesGroupAPIResponse?.data?.map((data) => {
    // return (
    //   <GrowDashboardCategoryContainer
    //     id={data?.id}
    //     categoryName={data?.name}
    //     count={0}
    //   >
    //     {/* <GrowDashboardCategoryItem /> */}
    //   </GrowDashboardCategoryContainer>
    // );
    return null;
  });
};

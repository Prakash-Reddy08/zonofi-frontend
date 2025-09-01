import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardMarketingView } from '../hooks/use-grow-dashboard-marketing-view';

interface GrowDashboardMarketingViewProps {
  id: string;
}
export const GrowDashboardMarketingView: React.FC<
  GrowDashboardMarketingViewProps
> = ({ id }) => {
  const { getMarketingGroupAPIResponse } = useGrowDashboardMarketingView({
    id,
  });
  return getMarketingGroupAPIResponse?.data?.map((data) => {
    return (
      <GrowDashboardCategoryContainer categoryName={data?.name} count={0}>
        hi
      </GrowDashboardCategoryContainer>
    );
  });
};

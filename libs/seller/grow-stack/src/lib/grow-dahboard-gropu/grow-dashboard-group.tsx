import React from 'react';
import { useGrowDashboardGroup } from '../hooks/use-grow-dashboard-group';
import { LoadingSpinner } from '@zonofi/shared';
import { GrowDashboardCategoryItem } from '../grow-dashboard-category-thread/grow-dashboard-category-item';

interface GrowDashboardGroupProps {
  id: string;
}
export const GrowDashboardGroup: React.FC<GrowDashboardGroupProps> = ({
  id,
}) => {
  const { groupMembersData, getGroupMembersAPIResponse } =
    useGrowDashboardGroup({ id });
  return getGroupMembersAPIResponse.isLoading ? (
    <LoadingSpinner size={'large'} />
  ) : (
    groupMembersData.map((data) => {
      return <GrowDashboardCategoryItem data={data} />;
    })
  );
};

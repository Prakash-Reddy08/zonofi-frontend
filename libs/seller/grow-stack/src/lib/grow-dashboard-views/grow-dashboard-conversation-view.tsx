import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardConversationView } from '../hooks/use-grow-dashboard-conversation-view';

interface GrowDashboardConversationViewProps {
  id: string;
}
export const GrowDashboardConversationView: React.FC<
  GrowDashboardConversationViewProps
> = ({ id }) => {
  const { getConversationGroupAPIResponse } = useGrowDashboardConversationView({
    id,
  });
  return getConversationGroupAPIResponse?.data?.map(
    (data) =>
      // <GrowDashboardCategoryContainer
      //   id={data.id}
      //   categoryName={data.name}
      //   count={0}
      // >
      //   {/* {draft.map((data) => (
      //       <GrowDashboardCategoryItem data={data} />
      //     ))} */}
      // </GrowDashboardCategoryContainer>
      null
  );
};

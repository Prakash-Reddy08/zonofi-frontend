import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { GrowDashboardCategoryThread } from '../grow-dashboard-category-thread/grow-dashboard-category-thread';
import { FilterCategoryData, TabsCategories } from './model';

interface GrowDashboardConversationViewProps {
  data: FilterCategoryData[TabsCategories.Conversation];
}
export const GrowDashboardConversationView: React.FC<
  GrowDashboardConversationViewProps
> = ({ data }) => {
  const { accepted, billed, dispatched, draft, submitted } = data;
  return (
    <>
      <GrowDashboardCategoryContainer categoryName="Draft" count={draft.length}>
        {draft.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer
        categoryName="Submitted"
        count={submitted.length}
      >
        {submitted.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer
        categoryName="Accepted"
        count={accepted.length}
      >
        {accepted.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer
        categoryName="Dispatched"
        count={dispatched.length}
      >
        {dispatched.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
      <GrowDashboardCategoryContainer
        categoryName="Billed"
        count={billed.length}
      >
        {billed.map((data) => (
          <GrowDashboardCategoryThread categoryType="Order" data={data} />
        ))}
      </GrowDashboardCategoryContainer>
    </>
  );
};

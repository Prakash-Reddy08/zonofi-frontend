import React from 'react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardMarketingView } from '../hooks/use-grow-dashboard-marketing-view';
import { GrowDashboardGroup } from '../grow-dahboard-gropu/grow-dashboard-group';
import { LoadingSpinner } from '@zonofi/shared';

interface GrowDashboardMarketingViewProps {
  id: string;
}

export const GrowDashboardMarketingView: React.FC<
  GrowDashboardMarketingViewProps
> = ({ id }) => {
  const { getMarketingGroupAPIResponse, items, sensors, handleDragEnd } =
    useGrowDashboardMarketingView({
      id,
    });

  if (!items.length) {
    return null;
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items.map((item) => item.groupId)}
        strategy={verticalListSortingStrategy}
      >
        {items.map((data) => (
          <GrowDashboardCategoryContainer
            key={data.groupId}
            id={data.groupId}
            categoryName={data?.name}
            count={0}
          >
            {getMarketingGroupAPIResponse?.isFetching ? (
              <LoadingSpinner size={'small'} />
            ) : (
              <GrowDashboardGroup id={data?.groupId} />
            )}
          </GrowDashboardCategoryContainer>
        ))}
      </SortableContext>
    </DndContext>
  );
};

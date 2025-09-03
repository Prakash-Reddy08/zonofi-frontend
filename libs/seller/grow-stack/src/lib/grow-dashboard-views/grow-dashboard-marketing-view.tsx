import React from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardMarketingView } from '../hooks/use-grow-dashboard-marketing-view';
import { GrowDashboardGroup } from '../grow-dashboard-group/grow-dashboard-group';
import { LoadingSpinner } from '@zonofi/shared';

interface GrowDashboardMarketingViewProps {
  id: string;
}

export const GrowDashboardMarketingView: React.FC<
  GrowDashboardMarketingViewProps
> = ({ id }) => {
  const { getMarketingGroupAPIResponse, items, onDragEnd } =
    useGrowDashboardMarketingView({
      id,
    });

  if (!items.length) {
    return null;
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="groups" type="GROUP" direction="horizontal">
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="grow-dashboard-categories-container"
          >
            {items.map((data, index) => (
              <GrowDashboardCategoryContainer
                key={data.groupId}
                id={data.groupId}
                categoryName={data?.name}
                count={0}
                index={index}
              >
                {getMarketingGroupAPIResponse?.isFetching ? (
                  <LoadingSpinner size={'small'} />
                ) : (
                  <GrowDashboardGroup id={data?.groupId} />
                )}
              </GrowDashboardCategoryContainer>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

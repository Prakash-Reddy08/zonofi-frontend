import React from 'react';
import { DragDropContext, Droppable, DropResult } from '@hello-pangea/dnd';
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
  const { getMarketingGroupAPIResponse, items, handleDragEnd, handleItemMove } =
    useGrowDashboardMarketingView({
      id,
    });

  if (!items.length) {
    return null;
  }

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId, type } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    if (type === 'GROUP') {
      handleDragEnd(source.index, destination.index);
      return;
    }

    if (type === 'ITEM') {
      handleItemMove(
        draggableId,
        source.droppableId,
        destination.droppableId,
        source.index,
        destination.index
      );
    }
  };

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

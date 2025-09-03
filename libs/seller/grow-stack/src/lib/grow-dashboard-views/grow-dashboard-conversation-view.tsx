import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardConversationView } from '../hooks/use-grow-dashboard-conversation-view';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { GrowDashboardGroup } from '../grow-dashboard-group/grow-dashboard-group';
import { LoadingSpinner } from '@zonofi/shared';
interface GrowDashboardConversationViewProps {
  id: string;
}
export const GrowDashboardConversationView: React.FC<
  GrowDashboardConversationViewProps
> = ({ id }) => {
  const { getConversationGroupAPIResponse, items, onDragEnd } =
    useGrowDashboardConversationView({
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
                {getConversationGroupAPIResponse?.isFetching ? (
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

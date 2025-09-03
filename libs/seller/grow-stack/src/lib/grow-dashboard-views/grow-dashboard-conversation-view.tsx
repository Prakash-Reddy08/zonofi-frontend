import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardConversationView } from '../hooks/use-grow-dashboard-conversation-view';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { LoadingSpinner } from '@zonofi/shared';
import { GrowDashboardCategoryItem } from '../grow-dashboard-category-item/grow-dashboard-category-item';
interface GrowDashboardConversationViewProps {
  id: string;
}
export const GrowDashboardConversationView: React.FC<
  GrowDashboardConversationViewProps
> = ({ id }) => {
  const {
    getConversationGroupAPIResponse,
    items,
    groupMembersData,
    groupMetadata,
    onDragEnd,
  } = useGrowDashboardConversationView({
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
                count={groupMembersData[data.groupId]?.length || 0}
                index={index}
              >
                {getConversationGroupAPIResponse?.isFetching ||
                groupMetadata[data.groupId]?.isLoading ? (
                  <LoadingSpinner size={'small'} />
                ) : (
                  (groupMembersData[data.groupId] || [])?.map((data, index) => (
                    <GrowDashboardCategoryItem
                      key={data.id}
                      data={data}
                      index={index}
                    />
                  ))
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

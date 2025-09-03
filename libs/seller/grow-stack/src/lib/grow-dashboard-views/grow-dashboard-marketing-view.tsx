import React from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardMarketingView } from '../hooks/use-grow-dashboard-marketing-view';
import { LoadingSpinner } from '@zonofi/shared';
import { GrowDashboardCategoryItem } from '../grow-dashboard-category-thread/grow-dashboard-category-item';

interface GrowDashboardMarketingViewProps {
  id: string;
}

export const GrowDashboardMarketingView: React.FC<
  GrowDashboardMarketingViewProps
> = ({ id }) => {
  const {
    getMarketingGroupAPIResponse,
    items,
    groupMembersData,
    groupMetadata,
    isMovingItem,
    onDragEnd,
  } = useGrowDashboardMarketingView({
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
                {getMarketingGroupAPIResponse?.isFetching ||
                groupMetadata[data.groupId]?.isLoading ? (
                  <LoadingSpinner size={'small'} />
                ) : (
                  (groupMembersData[data.groupId] || [])?.map((data, index) => (
                    <GrowDashboardCategoryItem
                      key={data.id}
                      data={data}
                      index={index}
                      groupId={id}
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

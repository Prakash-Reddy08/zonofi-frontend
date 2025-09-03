import React from 'react';
import { GrowDashboardCategoryContainer } from '../grow-dashboard-filter-category/grow-dashboard-category-container';
import { useGrowDashboardSalesView } from '../hooks/use-grow-dashboard-sales-view';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { GrowDashboardGroup } from '../grow-dashboard-group/grow-dashboard-group';
import { LoadingSpinner } from '@zonofi/shared';
interface GrowDashboardSalesViewProps {
  id: string;
}
export const GrowDashboardSalesView: React.FC<GrowDashboardSalesViewProps> = ({
  id,
}) => {
  const { getSalesGroupAPIResponse, items, onDragEnd } =
    useGrowDashboardSalesView({ id });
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
                {getSalesGroupAPIResponse?.isFetching ? (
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

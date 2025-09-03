import React from 'react';
import './grow-dashboard-category-container.scss';
import { KebabMenu } from '@zonofi/zo-components';
import { Draggable, Droppable } from '@hello-pangea/dnd';

interface GrowDashboardCategoryContainerProps {
  children: React.ReactNode;
  categoryName: string;
  count: number;
  id: string;
  index: number;
}

export const GrowDashboardCategoryContainer: React.FC<
  GrowDashboardCategoryContainerProps
> = ({ children, categoryName, count, id, index }) => {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className="grow-dashboard-category-container"
          style={{
            ...provided.draggableProps.style,
            opacity: snapshot.isDragging ? 0.5 : 1,
          }}
        >
          <div
            className="grow-dashboard-category-container-header"
            {...provided.dragHandleProps}
          >
            <div className="grow-dashboard-category-container-header-name primary-font-semibold">
              {categoryName}
            </div>
            {/* <div className="grow-dashboard-category-container-header-count primary-font-bold">
              {count}
            </div> */}
            <KebabMenu options={[]} />
          </div>

          <Droppable droppableId={id} type="ITEM">
            {(provided, snapshot) => {
              return (
                <div
                  className="grow-dashboard-category-container-content"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    backgroundColor: snapshot.isDraggingOver
                      ? '#f0f8ff'
                      : 'transparent',
                    minHeight: '50px',
                    transition: 'background-color 0.2s ease',
                  }}
                >
                  {children}
                  {provided.placeholder}
                </div>
              );
            }}
          </Droppable>
        </div>
      )}
    </Draggable>
  );
};

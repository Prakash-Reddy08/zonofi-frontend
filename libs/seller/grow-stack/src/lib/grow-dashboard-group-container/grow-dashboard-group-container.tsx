import React from 'react';
import './grow-dashboard-group-container.scss';
import {
  KebabMenu,
  KebabMenuCampaignProps,
  KebabMenuProps,
} from '@zonofi/zo-components';
import { Draggable, Droppable } from '@hello-pangea/dnd';

interface GrowDashboardGroupContainerProps {
  children: React.ReactNode;
  categoryName: string;
  id: string;
  index: number;
  onLoadMore?: (groupId: string) => void;
  getKebabMenuOptions?: (
    groupId: string
  ) => KebabMenuProps['options'] | KebabMenuCampaignProps['options'];
}

export const GrowDashboardGroupContainer: React.FC<
  GrowDashboardGroupContainerProps
> = ({
  children,
  categoryName,
  id,
  index,
  onLoadMore,
  getKebabMenuOptions,
}) => {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => {
        const baseStyle = provided.draggableProps.style || {};
        const baseTransform = baseStyle.transform || '';

        const customTransform = snapshot.isDragging
          ? `${baseTransform} rotate(-2deg)`
          : baseTransform;
        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            className="grow-dashboard-group-container"
            style={{
              ...provided.draggableProps.style,
              transform: customTransform,
              border: snapshot.isDragging
                ? '3px solid #32A7E8'
                : '1px solid #D9D9D9',
            }}
          >
            <div
              className="grow-dashboard-group-container-header"
              {...provided.dragHandleProps}
            >
              <div className="grow-dashboard-group-container-header-name primary-font-semibold">
                {categoryName}
              </div>
              {/* <div className="grow-dashboard-group-container-header-count primary-font-bold">
              {count}
            </div> */}
              <KebabMenu options={getKebabMenuOptions?.(id) || []} />
            </div>

            <Droppable droppableId={id} type="ITEM">
              {(provided, snapshot) => {
                const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
                  const { scrollTop, scrollHeight, clientHeight } =
                    e.currentTarget;
                  if (scrollTop + clientHeight >= scrollHeight - 20) {
                    // reached bottom → load next page
                    onLoadMore?.(id);
                  }
                };
                return (
                  <div
                    className="grow-dashboard-group-container-content"
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    onScroll={handleScroll}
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
        );
      }}
    </Draggable>
  );
};

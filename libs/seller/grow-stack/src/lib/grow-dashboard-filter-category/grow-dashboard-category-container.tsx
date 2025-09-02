import React from 'react';
import './grow-dashboard-category-container.scss';
import { KebabMenu } from '@zonofi/zo-components';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface GrowDashboardCategoryContainerProps {
  children: React.ReactNode;
  categoryName: string;
  count: number;
  id: string;
}

export const GrowDashboardCategoryContainer: React.FC<
  GrowDashboardCategoryContainerProps
> = ({ children, categoryName, count, id }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="grow-dashboard-category-container"
    >
      <div
        className="grow-dashboard-category-container-header"
        {...attributes}
        {...listeners}
        style={{ cursor: 'grab' }}
      >
        <div className="grow-dashboard-category-container-header-name primary-font-semibold">
          {categoryName}
        </div>
        {/* <div className="grow-dashboard-category-container-header-count primary-font-bold">
          {count}
        </div> */}
        <KebabMenu options={[]} />
      </div>
      <div className="grow-dashboard-category-container-content">
        {children}
      </div>
    </div>
  );
};

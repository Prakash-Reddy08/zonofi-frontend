import React from 'react';
import './grow-dashboard-category-container.scss';
import { KebabMenu } from '@zonofi/zo-components';
interface GrowDashboardCategoryContainerProps {
  children: React.ReactNode;
  categoryName: string;
  count: number;
}
export const GrowDashboardCategoryContainer: React.FC<
  GrowDashboardCategoryContainerProps
> = ({ children, categoryName, count }) => {
  return (
    <div className="grow-dashboard-category-container">
      <div className="grow-dashboard-category-container-header">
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

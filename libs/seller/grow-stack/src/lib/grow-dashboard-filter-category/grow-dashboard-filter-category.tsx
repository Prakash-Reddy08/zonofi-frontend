import React from 'react';
import './grow-dashboard-filter-category.scss';
interface GrowDashboardFilterCategoryProps {
  children: React.ReactNode;
  categoryName: string;
  count: number;
}
export const GrowDashboardFilterCategory: React.FC<
  GrowDashboardFilterCategoryProps
> = ({ children, categoryName, count }) => {
  return (
    <div className="grow-dashboard-filter-category">
      <div className="grow-dashboard-filter-category-header">
        <div className="grow-dashboard-filter-category-header-name primary-font-semibold">
          {categoryName}
        </div>
        <div className="grow-dashboard-filter-category-header-count primary-font-bold">
          {count}
        </div>
      </div>
      <div className="grow-dashboard-filter-category-content">{children}</div>
    </div>
  );
};

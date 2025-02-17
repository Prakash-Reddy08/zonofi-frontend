import React from 'react';
import './threads-dashboard-filter-category.scss';
interface ThreadsDashboardFilterCategoryProps {
  children: React.ReactNode;
  categoryName: string;
  count: number;
}
export const ThreadsDashboardFilterCategory: React.FC<
  ThreadsDashboardFilterCategoryProps
> = ({ children, categoryName, count }) => {
  return (
    <div className="threads-dashboard-filter-category">
      <div className="threads-dashboard-filter-category-header">
        <div className="threads-dashboard-filter-category-header-name primary-font-semibold">
          {categoryName}
        </div>
        <div className="threads-dashboard-filter-category-header-count primary-font-bold">
          {count}
        </div>
      </div>
      <div className="threads-dashboard-filter-category-content">
        {children}
      </div>
    </div>
  );
};

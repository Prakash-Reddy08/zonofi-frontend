import React from 'react';
import './threads-dashboard.scss';
import {
  TabsCategories,
  ThreadsDashboardAllView,
  ThreadsDashboardCampaignView,
  ThreadsDashboardHeader,
  ThreadsDashboardOrderView,
} from '@zonofi/comms-threads-stack';
import { useThreadsDashboard } from './hooks/use-threads-dashboard';

export const ThreadsDashboard: React.FC = () => {
  const { activeTab, setActiveTab, filterCategoryData } = useThreadsDashboard();
  return (
    <div className="threads-dashboard primary-font-regular">
      <ThreadsDashboardHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="divider" />
      <div className="threads-dashboard-categories-container">
        {activeTab === 1 ? (
          <ThreadsDashboardAllView
            data={filterCategoryData[TabsCategories.All]}
          />
        ) : activeTab === 2 ? (
          <ThreadsDashboardCampaignView
            data={filterCategoryData[TabsCategories.Campaign]}
          />
        ) : (
          <ThreadsDashboardOrderView
            data={filterCategoryData[TabsCategories.Order]}
          />
        )}
      </div>
    </div>
  );
};

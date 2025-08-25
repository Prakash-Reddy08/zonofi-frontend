import React from 'react';
import './grow-dashboard.scss';
import {
  TabsCategories,
  GrowDashboardAllView,
  GrowDashboardCampaignView,
  GrowDashboardHeader,
  GrowDashboardOrderView,
} from '@zonofi/grow-stack';
import { useGrowDashboard } from './hooks/use-grow-dashboard';

export const GrowDashboard: React.FC = () => {
  const { activeTab, setActiveTab, filterCategoryData } = useGrowDashboard();
  return (
    <div className="threads-dashboard primary-font-regular">
      <GrowDashboardHeader activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="divider" />
      <div className="threads-dashboard-categories-container">
        {activeTab === 1 ? (
          <GrowDashboardAllView data={filterCategoryData[TabsCategories.All]} />
        ) : activeTab === 2 ? (
          <GrowDashboardCampaignView
            data={filterCategoryData[TabsCategories.Campaign]}
          />
        ) : (
          <GrowDashboardOrderView
            data={filterCategoryData[TabsCategories.Order]}
          />
        )}
      </div>
    </div>
  );
};

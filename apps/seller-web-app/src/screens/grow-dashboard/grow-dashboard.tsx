import React from 'react';
import './grow-dashboard.scss';
import {
  TabsCategories,
  GrowDashboardHeader,
  GrowDashboardSalesView,
  GrowDashboardConversationView,
  GrowDashboardMarketingView,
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
          <GrowDashboardSalesView
            data={filterCategoryData[TabsCategories.Sales]}
          />
        ) : activeTab === 2 ? (
          <GrowDashboardMarketingView
            data={filterCategoryData[TabsCategories.Marketing]}
          />
        ) : (
          <GrowDashboardConversationView
            data={filterCategoryData[TabsCategories.Conversation]}
          />
        )}
      </div>
    </div>
  );
};

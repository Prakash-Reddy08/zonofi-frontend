import React from 'react';
import './grow-dashboard.scss';
import {
  GrowDashboardHeader,
  GrowDashboardSalesView,
  GrowDashboardConversationView,
  GrowDashboardMarketingView,
} from '@zonofi/grow-stack';
import { useGrowDashboard } from './hooks/use-grow-dashboard';

export const GrowDashboard: React.FC = () => {
  const { activeTab, setActiveTab } = useGrowDashboard();
  return (
    <div className="threads-dashboard primary-font-regular">
      <GrowDashboardHeader activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="divider" />
      <div className="threads-dashboard-categories-container">
        {activeTab === 1 ? (
          <GrowDashboardSalesView />
        ) : activeTab === 2 ? (
          <GrowDashboardMarketingView />
        ) : (
          <GrowDashboardConversationView />
        )}
      </div>
    </div>
  );
};

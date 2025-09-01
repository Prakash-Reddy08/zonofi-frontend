import React from 'react';
import './grow-dashboard.scss';
import {
  GrowDashboardHeader,
  GrowDashboardSalesView,
  GrowDashboardConversationView,
  GrowDashboardMarketingView,
} from '@zonofi/grow-stack';
import { useGrowDashboard } from './hooks/use-grow-dashboard';
import { LoadingSpinner } from '@zonofi/shared';

export const GrowDashboard: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    salesId,
    marketingId,
    conversationId,
    getCustomerFunnelAPIResponse,
  } = useGrowDashboard();
  return getCustomerFunnelAPIResponse.isFetching ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <div className="grow-dashboard primary-font-regular">
      <GrowDashboardHeader activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="divider" />
      <div className="grow-dashboard-categories-container">
        {activeTab === 1 ? (
          <GrowDashboardSalesView id={salesId} />
        ) : activeTab === 2 ? (
          <GrowDashboardMarketingView id={marketingId} />
        ) : (
          <GrowDashboardConversationView id={conversationId} />
        )}
      </div>
    </div>
  );
};

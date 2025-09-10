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
    activeTabId,
    setActiveTabId,
    salesId,
    marketingId,
    conversationId,
    getCustomerFunnelAPIResponse,
    tabs,
    setTabs,
  } = useGrowDashboard();
  return getCustomerFunnelAPIResponse.isFetching ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <div className="grow-dashboard primary-font-regular">
      <GrowDashboardHeader
        activeTabId={activeTabId}
        setActiveTabId={setActiveTabId}
        tabs={tabs}
        setTabs={setTabs}
      />
      {/* <div className="divider" /> */}
      {activeTabId === salesId ? (
        <GrowDashboardSalesView
          id={salesId}
          funnelsData={getCustomerFunnelAPIResponse?.data?.data?.funnels || []}
        />
      ) : activeTabId === marketingId ? (
        <GrowDashboardMarketingView
          id={marketingId}
          funnelsData={getCustomerFunnelAPIResponse?.data?.data?.funnels || []}
        />
      ) : (
        <GrowDashboardConversationView id={conversationId} />
      )}
    </div>
  );
};

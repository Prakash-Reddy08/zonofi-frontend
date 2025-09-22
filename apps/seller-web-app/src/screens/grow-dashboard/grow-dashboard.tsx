import React from 'react';
import './grow-dashboard.scss';
import {
  GrowDashboardHeader,
  GrowDashboardSalesView,
  GrowDashboardConversationView,
  GrowDashboardMarketingView,
  GrowDashboardInitView,
} from '@zonofi/grow-stack';
import { useGrowDashboard } from './hooks/use-grow-dashboard';
import { LoadingSpinner } from '@zonofi/shared';

export const GrowDashboard: React.FC = () => {
  const {
    activeTabId,
    setActiveTabId,
    activeTabName,
    setActiveTabName,
    salesId,
    marketingId,
    conversationId,
    getCustomerFunnelAPIResponse,
    tabs,
    onDragEnd,
    initalizeFunnels,
    initalizeFunnelsAPIResponse,
    fetchFunnelsData,
    isListView,
    setIsListView,
  } = useGrowDashboard();

  if (getCustomerFunnelAPIResponse.isFetching) {
    return <LoadingSpinner size={'large'} />;
  }

  console.log('activeTabId : ', activeTabId);

  return (
    <div className="grow-dashboard primary-font-regular">
      {(getCustomerFunnelAPIResponse?.data?.data?.funnels || []).length ===
      0 ? (
        <GrowDashboardInitView
          initalizeFunnels={initalizeFunnels}
          initalizeFunnelsAPIResponse={initalizeFunnelsAPIResponse}
          fetchFunnelsData={fetchFunnelsData}
        />
      ) : (
        <>
          <GrowDashboardHeader
            activeTabId={activeTabId}
            setActiveTabId={setActiveTabId}
            setActiveTabName={setActiveTabName}
            tabs={tabs}
            onDragEnd={onDragEnd}
            setIsListView={setIsListView}
            isListView={isListView}
            showViewType={true}
          />
          {/* <div className="divider" /> */}
          {activeTabId === salesId ? (
            <GrowDashboardSalesView
              id={salesId}
              currentTab={activeTabName}
              funnelsData={
                getCustomerFunnelAPIResponse?.data?.data?.funnels || []
              }
            />
          ) : activeTabId === marketingId ? (
            <GrowDashboardMarketingView
              id={marketingId}
              currentTab={activeTabName}
              funnelsData={
                getCustomerFunnelAPIResponse?.data?.data?.funnels || []
              }
            />
          ) : (
            <GrowDashboardConversationView
              id={conversationId}
              isListView={isListView}
            />
          )}
        </>
      )}
    </div>
  );
};

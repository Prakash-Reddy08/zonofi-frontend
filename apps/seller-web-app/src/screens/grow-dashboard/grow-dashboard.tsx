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
import { ZoToast } from '@zonofi/zo-components';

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
    toastState,
    setToastState,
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
            tabs={tabs}
            onDragEnd={onDragEnd}
            setIsListView={setIsListView}
            isListView={isListView}
            showViewType={true}
          />
          <div className="divider" />
          {activeTabId === salesId ? (
            <GrowDashboardSalesView
              id={salesId}
              funnelsData={
                getCustomerFunnelAPIResponse?.data?.data?.funnels || []
              }
              setToastState={setToastState}
            />
          ) : activeTabId === marketingId ? (
            <GrowDashboardMarketingView
              id={marketingId}
              funnelsData={
                getCustomerFunnelAPIResponse?.data?.data?.funnels || []
              }
              setToastState={setToastState}
            />
          ) : (
            <GrowDashboardConversationView
              id={conversationId}
              setToastState={setToastState}
              isListView={isListView}
            />
          )}
        </>
      )}
      <ZoToast
        toastMessage={toastState.message}
        displayToast={toastState.isOpen}
        type={toastState.type}
        toastTime={3}
      />
    </div>
  );
};

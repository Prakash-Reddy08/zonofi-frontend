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
import { LoadingSpinner, SHARED_SVGS } from '@zonofi/shared';
import { ZoToast } from '@zonofi/zo-components';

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
    toastState,
    setToastState,
    onDragEnd,
    initalizeFunnels,
    initalizeFunnelsAPIResponse,
    fetchFunnelsData,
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
            setActiveTabName={setActiveTabName}
            tabs={tabs}
            onDragEnd={onDragEnd}
          />
          {/* <div className="divider" /> */}
          {activeTabId === salesId ? (
            <GrowDashboardSalesView
              id={salesId}
              currentTab={activeTabName}
              funnelsData={
                getCustomerFunnelAPIResponse?.data?.data?.funnels || []
              }
              setToastState={setToastState}
            />
          ) : activeTabId === marketingId ? (
            <GrowDashboardMarketingView
              id={marketingId}
              currentTab={activeTabName}
              funnelsData={
                getCustomerFunnelAPIResponse?.data?.data?.funnels || []
              }
              setToastState={setToastState}
            />
          ) : (
            <GrowDashboardConversationView
              id={conversationId}
              setToastState={setToastState}
            />
          )}
        </>
      )}
      <ZoToast
        toastMessage={toastState.message}
        displayToast={toastState.isOpen}
        type={toastState.type}
        toastTime={3}
        startAdornment={
          toastState.type === 'success' ? (
            <SHARED_SVGS.VerificationSuccess />
          ) : (
            <SHARED_SVGS.ErrorIconRed />
          )
        }
      />
    </div>
  );
};

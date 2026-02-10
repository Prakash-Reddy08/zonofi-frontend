import React from 'react';
import './grow-dashboard.scss';
import {
  GrowDashboardHeader,
  GrowDashboardConversationView,
  GrowDashboardFunnelView,
  GrowDashboardInitView,
  FunnelSettings,
  GrowQueries,
} from '@zonofi/grow-stack';
import { useGrowDashboard } from './hooks/use-grow-dashboard';
import { LoadingSpinner } from '@zonofi/shared';

export const GrowDashboard: React.FC = () => {
  const {
    activeTabId,
    setActiveTabName,
    conversationId,
    getCustomerFunnelAPIResponse,
    tabs,
    onDragEnd,
    initalizeFunnels,
    initalizeFunnelsAPIResponse,
    fetchFunnelsData,
    isListView,
    onChangeActiveTab,
    setIsListView,
    createNewFunnel,
    updateFunnel,
    updateFunnelResponse,
    deleteFunnel,
    editFunnelAPIResponse,
    openFunnelSettings,
    setOpenFunnelSettings,
    pinnedFunnelId,
    queriesId,
    onPinnedFunnelClick,
    showViewType,
  } = useGrowDashboard();

  if (
    getCustomerFunnelAPIResponse.isLoading ||
    getCustomerFunnelAPIResponse.isUninitialized
  ) {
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
      ) : !activeTabId ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <GrowDashboardHeader
            activeTabId={activeTabId}
            setActiveTabId={onChangeActiveTab}
            setActiveTabName={setActiveTabName}
            tabs={tabs}
            setIsListView={setIsListView}
            isListView={isListView}
            showViewType={showViewType}
            pinnedFunnelId={pinnedFunnelId}
            onPinnedFunnelClick={onPinnedFunnelClick}
          />
          {/* <div className="divider" /> */}
          {activeTabId === conversationId ? (
            <GrowDashboardConversationView
              id={conversationId}
              isListView={isListView}
            />
          ) : activeTabId === queriesId ? (
            <GrowQueries />
          ) : (
            <GrowDashboardFunnelView
              id={activeTabId}
              funnelsData={
                getCustomerFunnelAPIResponse?.data?.data?.funnels || []
              }
              openFunnelSettings={() => setOpenFunnelSettings(true)}
            />
          )}
          {/* <GrowQueryDetails /> */}
          {openFunnelSettings && (
            <FunnelSettings
              onClose={() => setOpenFunnelSettings(false)}
              tabs={tabs}
              onDragEnd={onDragEnd}
              createNewFunnel={createNewFunnel}
              updateFunnelResponse={updateFunnelResponse}
              updateFunnel={updateFunnel}
              deleteFunnel={deleteFunnel}
              editFunnelAPIResponse={editFunnelAPIResponse}
            />
          )}
        </>
      )}
    </div>
  );
};

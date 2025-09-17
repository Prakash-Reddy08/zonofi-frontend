import React, { useState } from 'react';
import './grow-customer-details-screen.scss';
import { CustomerSegmentDrawer, Z_SVGS } from '@zonofi/seller-design-system';
import { useSearchParams } from 'react-router-dom';
import {
  GrowCustomerDetailsConversation,
  GrowCustomerDetailsConversationsList,
  GrowCustomerDetailsExtraInfo,
  GrowCustomerDetailsLedger,
  EmptyConversation,
  useGetConversationList,
  MoveLifecycleModal,
} from '@zonofi/grow-stack';
import { useGrowCustomerDetailsScreen } from './use-grow-cusotmer-details-screen';
import {
  AssignRouterCustomer,
  CustomerData,
  CustomerSearchResponse,
} from '@zonofi/seller-rtk-store';

export const GrowCustomerDetailsScreen: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const {
    conversationsData,
    closedConversationsData,
    loadMoreData,
    hasMoreData,
    isLoading,
    isLoadingClosed,
    chips,
    loadMoreDataClosed,
    hasMoreDataClosed,
  } = useGetConversationList({ customerId });

  const {
    onBack,
    onSave,
    customerData,
    getCustomerDetailsAPIResponse,
    updateCustomerDetails,
    updateCustomerAPIResponse,
    showCustomerConversations,
    conversationId,
    onConversationBackClick,
    setShowCustomerConversations,
    setConversationId,
    setShippingAddressSameAsPhysical,
    refreshCustomerData,
    tab,
    segmentDrawerType,
    onCloseSegmentDrawer,
    onAddSegment,
    onRemoveRoute,
    onRemoveSegment,
    onAddRoutes,
    selectedRoutes,
    selectedSegments,
  } = useGrowCustomerDetailsScreen();
  console.log('tab : ', tab);

  return (
    <div className="grow-customer-details">
      <div
        className="grow-customer-details-header"
        onClick={(e) => {
          e.stopPropagation();
          onBack();
        }}
      >
        <Z_SVGS.CloseCross />
        <span className="seller-font-size-heading primary-font-semibold">
          {customerData?.companyName ?? '-'}
        </span>
      </div>
      <div className="grow-customer-details-body">
        <div className="grow-customer-details-body-left">
          <GrowCustomerDetailsLedger
            customerData={customerData}
            updateCustomerDetails={updateCustomerDetails}
            refreshCustomerData={refreshCustomerData}
            isLoading={
              getCustomerDetailsAPIResponse?.isLoading ||
              getCustomerDetailsAPIResponse?.isFetching
            }
            onAddSegment={onAddSegment}
            onAddRoutes={onAddRoutes}
            onRemoveRoute={onRemoveRoute}
            onRemoveSegment={onRemoveSegment}
          />
          <GrowCustomerDetailsExtraInfo
            customerData={customerData}
            updateCustomerDetails={updateCustomerDetails}
            onSave={onSave}
            isLoadingSave={updateCustomerAPIResponse?.isLoading}
            isLoading={
              getCustomerDetailsAPIResponse?.isLoading ||
              getCustomerDetailsAPIResponse?.isFetching
            }
            setShippingAddressSameAsPhysical={setShippingAddressSameAsPhysical}
          />
        </div>
        <div className="grow-customer-details-body-right">
          {showCustomerConversations ? (
            <GrowCustomerDetailsConversation
              conversationId={conversationId}
              onBackClick={onConversationBackClick}
            />
          ) : (
            <>
              <div className="grow-customer-details-body-right-conversations-container">
                <span className="primary-font-semibold seller-font-size-sub-heading">
                  All Conversations
                </span>
                <GrowCustomerDetailsConversationsList
                  data={conversationsData}
                  setShowCustomerConversations={setShowCustomerConversations}
                  setConversationId={setConversationId}
                  loadMoreData={loadMoreData}
                  hasMoreData={hasMoreData}
                  isLoading={isLoading}
                  chips={chips}
                  showFilters={true}
                />
              </div>
              <div className="grow-customer-details-body-right-conversations-container">
                <span className="primary-font-semibold seller-font-size-sub-heading">
                  Closed Conversations
                </span>
                <GrowCustomerDetailsConversationsList
                  data={closedConversationsData}
                  setShowCustomerConversations={setShowCustomerConversations}
                  setConversationId={setConversationId}
                  hasMoreData={hasMoreDataClosed}
                  isLoading={isLoadingClosed}
                  loadMoreData={loadMoreDataClosed}
                />
              </div>
            </>
          )}
        </div>
      </div>
      <CustomerSegmentDrawer
        isOpen={segmentDrawerType !== null}
        tab={tab}
        onClose={() => {
          onCloseSegmentDrawer();
        }}
        type={segmentDrawerType}
        selectedCustomers={[
          {
            id: customerId,
            customer_segment: customerData?.segments,
            routes: customerData?.routes,
          },
        ]}
        inviteId={customerId}
        refreshCustomerScreen={() => {
          refreshCustomerData();
          onCloseSegmentDrawer();
        }}
        selectedRoutes={selectedRoutes}
        selectedSegments={selectedSegments}
      />
    </div>
  );
};

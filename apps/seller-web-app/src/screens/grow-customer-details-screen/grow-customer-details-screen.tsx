import React from 'react';
import './grow-customer-details-screen.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useSearchParams } from 'react-router-dom';
import {
  GrowCustomerDetailsConversation,
  GrowCustomerDetailsConversationsList,
  GrowCustomerDetailsExtraInfo,
  GrowCustomerDetailsLedger,
  EmptyConversation,
  useGetConversationList,
} from '@zonofi/grow-stack';
import { useGrowCustomerDetailsScreen } from './use-grow-cusotmer-details-screen';

export const GrowCustomerDetailsScreen: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const {
    conversationsData,
    onScroll,
    lastItemRef,
    loadMoreData,
    hasMoreData,
    isLoading,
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
  } = useGrowCustomerDetailsScreen();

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
            isLoading={
              getCustomerDetailsAPIResponse?.isLoading ||
              getCustomerDetailsAPIResponse?.isFetching
            }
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
                <span className="primary-font-semibold seller-font-size-medium">
                  All Conversations
                </span>
                {conversationsData?.length > 0 ? (
                  <GrowCustomerDetailsConversationsList
                    data={conversationsData}
                    onScroll={onScroll}
                    setShowCustomerConversations={setShowCustomerConversations}
                    setConversationId={setConversationId}
                    lastItemRef={lastItemRef}
                    loadMoreData={loadMoreData}
                    hasMoreData={hasMoreData}
                    isLoading={isLoading}
                  />
                ) : (
                  <EmptyConversation />
                )}
              </div>
              <div className="grow-customer-details-body-right-conversations-container">
                <span className="primary-font-semibold seller-font-size-medium">
                  Closed Conversations
                </span>
                {conversationsData?.filter((data) => data?.status === 'Close')
                  .length > 0 ? (
                  <GrowCustomerDetailsConversationsList
                    data={conversationsData?.filter(
                      (data) => data?.status === 'Close'
                    )}
                    onScroll={onScroll}
                    setShowCustomerConversations={setShowCustomerConversations}
                    setConversationId={setConversationId}
                    lastItemRef={lastItemRef}
                    loadMoreData={loadMoreData}
                  />
                ) : (
                  <EmptyConversation />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

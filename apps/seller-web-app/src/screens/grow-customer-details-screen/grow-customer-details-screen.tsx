import React, { useEffect, useState } from 'react';
import './grow-customer-details-screen.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import {
  GrowCustomerDetailsConversation,
  GrowCustomerDetailsConversationsList,
  GrowCustomerDetailsExtraInfo,
  GrowCustomerDetailsLedger,
  EmptyConversation,
  useGetConversationList,
} from '@zonofi/grow-stack';
import {
  CreateCustomerRequest,
  CustomerSearchResponse,
  dispatch,
  getWorkspaceId,
  updateWaConfig,
  useAppSelector,
  useLazyGetWhatsappConfigQuery,
  useLazySearchCustomerQuery,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';

export const GrowCustomerDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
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

  const workspaceId = useAppSelector(getWorkspaceId);

  const [customerData, setCustomerData] = useState<CustomerSearchResponse>();

  const [conversationId, setConversationId] = useState<string>('');

  const [showCustomerConversations, setShowCustomerConversations] =
    useState<boolean>(false);

  const [getCustomerDetailsAPI, getCustomerDetailsAPIResponse] =
    useLazySearchCustomerQuery();
  const [updateCustomerAPI, updateCustomerAPIResponse] =
    useOrgsUpdateCustomersMutation();

  const [getWaConfig, getWaConfigResponse] = useLazyGetWhatsappConfigQuery();

  const onSave = () => {
    let updatedCustomer: CreateCustomerRequest = {
      phone: customerData?.invite?.phone,
      customerDetails: {
        ...customerData,
        ...customerData.invite,
      },
    };

    updateCustomerAPI({
      workspaceId: workspaceId,
      inviteId: customerId,
      body: {
        ...updatedCustomer,
      },
    });
  };

  const onBack = () => {
    navigate(ALL_ROUTES.GROW_DASHBOARD.path);
  };

  const onConversationBackClick = () => {
    setShowCustomerConversations(false);
    setConversationId('');
  };

  const updateCustomerDetails = (key: string, val: any) => {
    setCustomerData((prevData) => {
      return {
        ...prevData,
        [key]: val,
      };
    });
  };

  const callCustomerDetails = () => {
    getCustomerDetailsAPI({
      workspaceId: workspaceId,
      inviteId: customerId,
      includeInactive: true,
      includeCFA: false,
      includeTeamMembers: true,
    });
  };

  useEffect(() => {
    getWaConfig({ sellerWorkspaceId: workspaceId });
  }, []);

  useEffect(() => {
    if (getWaConfigResponse.isSuccess && getWaConfigResponse.data) {
      dispatch(updateWaConfig(getWaConfigResponse.data));
    }
  }, [getWaConfigResponse]);

  useEffect(() => {
    if (customerId) {
      callCustomerDetails();
      // getCustomerDetailsAPI({
      //   workspaceId: workspaceId,
      //   inviteId: customerId,
      //   includeInactive: true,
      //   includeCFA: false,
      //   includeTeamMembers: true,
      // });
    }
  }, [customerId]);

  useEffect(() => {
    if (getCustomerDetailsAPIResponse?.isSuccess) {
      setCustomerData(getCustomerDetailsAPIResponse?.data);
    }
  }, [getCustomerDetailsAPIResponse]);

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

import { useEffect, useState } from 'react';
import './grow-customer-details-screen.scss';
import { ALL_ROUTES } from '@zonofi/shared';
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
import { useNavigate, useSearchParams } from 'react-router-dom';

export const useGrowCustomerDetailsScreen = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const customerId = params?.get('id');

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

  return {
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
  };
};

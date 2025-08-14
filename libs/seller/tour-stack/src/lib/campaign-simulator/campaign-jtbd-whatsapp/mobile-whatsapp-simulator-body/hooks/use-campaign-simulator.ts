import { useGetChannelDetails } from '@zonofi/chats-common';
import {
  CustomerSearchResponse,
  getWorkspace,
  useAppSelector,
  useCreateTrialCampaignMutation,
  useGetAllCampaignsMutation,
  useLazyGetCampaignCustomersQuery,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

interface useCampaignSimulatorProps {
  setChannelId: (val: string) => void;
  setCustomer: (val: CustomerSearchResponse) => void;
}

export const useCampaignSimulator = ({
  setChannelId,
  setCustomer,
}: useCampaignSimulatorProps) => {
  const workspace = useAppSelector(getWorkspace);
  const [getCampaignsListReq, getCampaignsListRes] =
    useGetAllCampaignsMutation();
  const [getCampaignCustomersReq, getCampaignCustomersRes] =
    useLazyGetCampaignCustomersQuery();
  const [getCustomerDetailsReq, getCustomerDetailsRes] =
    useLazySearchCustomerQuery();
  const [createTrialCampaignReq, createTrialCampaignRes] =
    useCreateTrialCampaignMutation();
  const { channelDetails, getChannelDetailsByCustomer } = useGetChannelDetails(
    {}
  );

  const createTrialCampaign = () => {
    createTrialCampaignReq({
      params: {
        sellerWorkspaceId: workspace?.id,
      },
    });
  };

  const getCampaignCustomers = (id: string) => {
    getCampaignCustomersReq({
      id: id,
      workspaceId: workspace?.id,
      sellerWorkspaceId: workspace?.id,
      pageNo: 1,
      pageSize: 20,
    });
  };

  useEffect(() => {
    getCampaignsListReq({
      workspaceId: workspace?.id,
      sellerWorkspaceId: workspace?.id,
      body: {},
    });
  }, []);

  useEffect(() => {
    if (getCampaignsListRes?.isSuccess && getCampaignsListRes?.data) {
      const data = getCampaignsListRes?.data?.data || [];
      const trialCampaign = data?.find(
        (item) => item?.name === 'Trial Campaign'
      );
      if (trialCampaign) {
        getCampaignCustomers(trialCampaign?.id ?? '');
      } else {
        createTrialCampaign();
      }
    }
  }, [getCampaignsListRes]);

  useEffect(() => {
    if (getCampaignCustomersRes?.isSuccess && getCampaignCustomersRes?.data) {
      const data = getCampaignCustomersRes?.data?.data;
      const customerId = data?.customers?.[0]?.inviteId ?? '';

      getCustomerDetailsReq({
        workspaceId: workspace?.id,
        inviteId: customerId,
        includeCFA: false,
        includeInactive: false,
      });
    }
  }, [getCampaignCustomersRes]);

  useEffect(() => {
    if (getCustomerDetailsRes?.isSuccess) {
      setCustomer(getCustomerDetailsRes?.data);
      console.log('test: response: ', getCustomerDetailsRes?.data);
      getChannelDetailsByCustomer(
        getCustomerDetailsRes?.data?.inviteId ?? '',
        'C'
      );
    }
  }, [getCustomerDetailsRes]);

  useEffect(() => {
    if (
      createTrialCampaignRes?.isSuccess &&
      createTrialCampaignRes?.data?.statusCode === 201
    ) {
      getCampaignCustomers(createTrialCampaignRes?.data?.id);
    }
  }, [createTrialCampaignRes]);

  useEffect(() => {
    if (channelDetails) {
      setChannelId(channelDetails?.id);
    }
  }, [channelDetails]);
};

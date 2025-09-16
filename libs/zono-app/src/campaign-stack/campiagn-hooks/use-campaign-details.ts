import { useEffect, useState } from 'react';
import {
  dispatch,
  showToast,
  getWorkspaceId,
  useAppSelector,
  ReturnOnInvestmentsDetails,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsQuery,
  ErrorVariants,
} from '@zonofi/seller-rtk-store';
import {
  UploadFile,
  CTWADetailData,
  CampaignFunnelDataState,
  CampaignDetailsDataState,
} from '../../types';
import { Strings } from '../../locales';

export const useCampaignDetails = (campaignId: string) => {
  const workspaceId: string = useAppSelector(getWorkspaceId) ?? '';
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  // API Query Hook
  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();

  const fetchCampaignByIdApiCall = () => {
    fetchCampaignById({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      campaignId,
    });
  };

  useEffect(() => {
    if (campaignId) {
      fetchCampaignByIdApiCall();
    }
  }, [campaignId]);

  return { fetchCampaignByIdApiCall };
};

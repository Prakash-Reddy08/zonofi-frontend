import { useEffect } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsQuery,
} from '@zonofi/seller-rtk-store';

export const useFetchCampaignDetails = (campaignId: string) => {
  const workspaceId = useAppSelector(getWorkspaceId) ?? '';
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

  return { campaignDetails: campaignByIdResponse?.data?.data };
};

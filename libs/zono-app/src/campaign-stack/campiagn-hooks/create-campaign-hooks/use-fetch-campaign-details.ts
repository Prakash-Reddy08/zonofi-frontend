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

  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();

  useEffect(() => {
    if (campaignId) {
      fetchCampaignById({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        campaignId,
      });
    }
  }, [campaignId]);

  return { campaignDetails: campaignByIdResponse?.data?.data };
};

import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { useLazyGetCampaignDetailsQuery } from '@zonofi/zono-money-store';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useCampaignDetail = () => {
  const workspace = useAppSelector(getWorkspace);
  const [params] = useSearchParams();
  const [getCampaign, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();

  const getCampaignDetails = () => {
    getCampaign({
      workspaceId: workspace.id,
      campaignId: params?.get('id') || '',
      params: {
        sellerWorkspaceId: workspace.id,
      },
    });
  };

  useEffect(() => {
    getCampaignDetails();
  }, []);

  return {
    getCampaignDetails,
    getCampaignDetailsResponse,
  };
};

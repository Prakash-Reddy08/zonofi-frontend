import {
  getWorkspaceId,
  useAppSelector,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useMemo } from 'react';

export const useCampaignDetails = (campaignId: string) => {
  const workspaceId: string = useAppSelector(getWorkspaceId) ?? '';
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  // API Query Hook
  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();

  const fetchCampaignByIdApiCall = (campaignId: string) => {
    fetchCampaignById({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      campaignId,
    });
  };

  useEffect(() => {
    if (campaignId) {
      fetchCampaignByIdApiCall(campaignId);
    }
  }, [campaignId]);

  const { headerText, subHeaderText } = useMemo(() => {
    if (campaignByIdResponse.isLoading) {
      return { headerText: '....', subHeaderText: '....' };
    }
    const data = campaignByIdResponse?.data?.data;

    return {
      headerText: data?.campaignName ?? '-',
      subHeaderText: data?.publishedDate
        ? moment(data.publishedDate).format(
            '[Created on] MMMM DD, YYYY hh:mm A'
          )
        : '-',
    };
  }, [campaignByIdResponse]);

  return { headerText, subHeaderText, data: campaignByIdResponse?.data?.data };
};

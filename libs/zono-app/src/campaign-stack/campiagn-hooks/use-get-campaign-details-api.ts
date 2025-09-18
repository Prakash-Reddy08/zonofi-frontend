import { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsQuery,
  dispatch,
  updateCampaignDetailsData,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

export const useGetCampaignDetailsApi = (campaignId: string) => {
  const workspaceId: string = useAppSelector(getWorkspaceId) ?? '';
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [headerText, setHeaderText] = useState<string>('');
  const [subHeaderText, setSubHeaderText] = useState<string>('');
  const [isCTWAEnabled, setIsCTWEnabled] = useState<boolean>(false);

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

  useEffect(() => {
    if (campaignByIdResponse.isLoading) {
      setHeaderText('....');
      setSubHeaderText('....');
    }

    if (campaignByIdResponse.isSuccess && campaignByIdResponse.data?.data) {
      const data = campaignByIdResponse.data.data;
      dispatch(updateCampaignDetailsData(data));
      setHeaderText(data?.campaignName ?? '-');
      setSubHeaderText(
        data?.publishedDate
          ? moment(data.publishedDate).format(
              '[Created on] MMMM DD, YYYY hh:mm A'
            )
          : '-'
      );
      setIsCTWEnabled(data.isCTWAEnabled);
    }
  }, [campaignByIdResponse]);

  return { headerText, subHeaderText, isCTWAEnabled };
};

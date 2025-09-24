import { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsQuery,
  dispatch,
  updateCampaignDetailsData,
  updateCampaignAudienceType,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isUndefined } from 'lodash';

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
      setIsCTWEnabled(data?.isCTWAEnabled);

      const audienceType =
        data?.audienceType === 'static'
          ? 'Customers'
          : !isUndefined(data?.dynamicSegments[0]?.dynamicSegmentId)
            ? 'Dynamic Segments'
            : data?.customerGroups[0]?.customerGroupType === 'SEGMENT'
              ? 'Segments'
              : 'Routes';

      dispatch(updateCampaignAudienceType(audienceType as string));
    }
  }, [campaignByIdResponse]);

  return { headerText, subHeaderText, isCTWAEnabled };
};

import {
  dispatch,
  EpochScreenType,
  getWorkspace,
  updateEpochTimeWithScreen,
  useAppSelector,
  getEpochRangeWithScreen,
  useLazyGetCampaignDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useCampaignDetail = () => {
  const workspace = useAppSelector(getWorkspace);
  const [params] = useSearchParams();
  const [popup, setPopup] = useState(false);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CAMPAIGN_DETAIL)
  );
  const [getCampaign, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();

  const setDateSelectionRange = (val: { startDate: Date; endDate: Date }) => {
    dispatch(
      updateEpochTimeWithScreen({
        startDate: val?.startDate,
        endDate: val?.endDate,
        screen: EpochScreenType.CAMPAIGN_DETAIL,
      })
    );
  };

  const getCampaignDetails = () => {
    getCampaign({
      workspaceId: workspace.id,
      campaignId: params?.get('id') || '',
      sellerWorkspaceId: workspace.id,
    });
  };

  useEffect(() => {
    getCampaignDetails();
  }, []);

  const campaignDetails = {
    isLoading: getCampaignDetailsResponse?.isLoading,
    data: getCampaignDetailsResponse?.data?.data
  }

  return {
    popup,
    startDate,
    endDate,
    campaginDetails: campaignDetails,
    setPopup,
    setDateSelectionRange,
  };
};

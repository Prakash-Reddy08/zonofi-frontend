import {
  dispatch,
  EpochScreenType,
  getWorkspace,
  updateEpochTimeWithScreen,
  useAppSelector,
  getEpochRangeWithScreen,
  useLazyGetCampaignDetailsQuery,
  CampaignActionType,
  useLazyGetCampaignCustomersQuery,
  useGetCampaignProductsMutation
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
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
  const [openCampaignDrawer, setOpenCampaignDrawer]  = useState<boolean>(false)
  const [actionType, setActionType] = useState<CampaignActionType>(CampaignActionType.CREATE_CAMPAIGN)
  const [selectedTab, setSelectedTab] = useState('Products');

  const tabs = [
    {
        tabName: 'Customers',
        tabIcon: SHARED_SVGS.CustomersIcon,
      },
    {
      tabName: 'Products',
      tabIcon: SHARED_SVGS.ProductIcon,
    },
  ];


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
    openCampaignDrawer, 
    setOpenCampaignDrawer,
    actionType, 
    setActionType,
    selectedTab, 
    setSelectedTab,
    tabs,
  };
};

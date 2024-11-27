import {
  dispatch,
  EpochScreenType,
  getWorkspace,
  updateEpochTimeWithScreen,
  useAppSelector,
  getEpochRangeWithScreen,
  useLazyGetCampaignDetailsQuery,
  CampaignActionType,
  useCreateCampaignMutation,
  getWorkspaceId,
  usePublishCampaignMutation,
  clearAppliedFilter,
  updateCalendarInputItem,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useCampaignDetail = ({
  removalSuccess,
}: {
  removalSuccess: boolean;
}) => {
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [params] = useSearchParams();
  const [popup, setPopup] = useState(false);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CAMPAIGN_DETAIL)
  );
  const [getCampaign, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();
  const [openCampaignDrawer, setOpenCampaignDrawer] = useState<boolean>(false);
  const [actionType, setActionType] = useState<CampaignActionType>(
    CampaignActionType.CREATE_CAMPAIGN
  );
  const [selectedTab, setSelectedTab] = useState('Customers');
  const [recentAddedCustomerIds, setRecentAddedCustomerIds] = useState<
    string[]
  >([]);
  const [recentAddedProductIds, setRecentAddedProductIds] = useState<string[]>(
    []
  );
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [successModal, setSuccessModal] = useState(false);
  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
  });
  const [publishCampaign, publishCampaignResponse] =
    usePublishCampaignMutation();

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
      workspaceId,
      campaignId: params?.get('id') || '',
      sellerWorkspaceId: workspace.id,
    });
  };

  useEffect(() => {
    if (createCampaignResponse?.isSuccess) {
      setRecentAddedCustomerIds([]);
      setRecentAddedProductIds([]);
      setSuccessModal(true);
      getCampaignDetails();
    }
  }, [createCampaignResponse, openCampaignDrawer, removalSuccess]);

  useEffect(() => {
    if (publishCampaignResponse?.isSuccess) {
      setSuccessModal(true);
    }
  }, [publishCampaignResponse]);

  useEffect(() => {
    getCampaignDetails();
    dispatch(clearAppliedFilter());
    dispatch(
      updateCalendarInputItem({
        value: '',
        key: '',
      })
    );
  }, []);

  const campaignId = params?.get('id') || '';

  const onClickPublish = async (
    publishedNow: boolean,
    customerIds?: string[]
  ) => {
    if (customerIds && !_.isEmpty(customerIds)) {
      const formData = new FormData();
      const campaignData = getCampaignDetailsResponse?.data?.data;
      //@ts-ignore
      formData.append('sendNow', publishedNow);
      formData.append('name', campaignData?.campaignName ?? '');
      formData.append('description', campaignData?.description ?? '');

      if (campaignData?.type) {
        formData.append('type', campaignData?.type ?? '');
      }
      if (campaignData?.productView) {
        formData.append('imagePreview', campaignData?.productView ?? '');
      }

      customerIds?.forEach((id) => {
        formData.append('customerIds[]', id);
      });

      formData.append('id', campaignId);

      await createCampaign({
        workspaceId: workspace.id,
        sellerWorkspaceId: workspace.id,
        body: formData,
      });
    } else {
      publishCampaign({
        workspaceId,
        sellerWorkspaceId: workspaceId,
        body: {
          campaignId,
          sendAll: true,
        },
      });
    }
  };

  const campaignDetails = {
    isLoading: getCampaignDetailsResponse?.isLoading,
    data: getCampaignDetailsResponse?.data?.data,
  };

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
    recentAddedCustomerIds,
    setRecentAddedCustomerIds,
    recentAddedProductIds,
    setRecentAddedProductIds,
    onClickPublish,
    successModal,
    setSuccessModal,
    warningModal,
    setWarningModal,
    campaignId,
    getCampaignDetails,
  };
};

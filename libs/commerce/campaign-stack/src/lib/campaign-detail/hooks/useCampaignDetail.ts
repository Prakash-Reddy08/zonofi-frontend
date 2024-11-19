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
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useCampaignDetail = ({
  removeCustomerFromCampaignResponseIsSuccess,
  removeProductFromCampaignResponseIsSuccess,
}: {
  removeCustomerFromCampaignResponseIsSuccess: boolean;
  removeProductFromCampaignResponseIsSuccess: boolean;
}) => {
  const workspace = useAppSelector(getWorkspace);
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
  const [productIds, setProductIds] = useState<string[]>([]);
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [successModal, setSuccessModal] = useState(false);
  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
  });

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
    console.log('getCampaignDetails is being called');
    getCampaign({
      workspaceId: workspace.id,
      campaignId: params?.get('id') || '',
      sellerWorkspaceId: workspace.id,
    });
  };

  useEffect(() => {
    if (
      createCampaignResponse?.isSuccess ||
      removeCustomerFromCampaignResponseIsSuccess ||
      removeProductFromCampaignResponseIsSuccess
    ) {
      setRecentAddedCustomerIds([]);
      setSuccessModal(true);
      getCampaignDetails();
    }
  }, [
    createCampaignResponse,
    openCampaignDrawer,
    removeCustomerFromCampaignResponseIsSuccess,
    removeProductFromCampaignResponseIsSuccess,
  ]);

  useEffect(() => {
    getCampaignDetails();
  }, []);

  const convertImageUrlToBase64 = async (imageUrl: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const reader = new FileReader();
      return new Promise((resolve, reject) => {
        reader.onloadend = () => {
          resolve(reader.result);
        };

        reader.onerror = () => {
          reject('Error reading the image blob');
        };
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error('Error converting image URL to base64:', error);
      return '';
    }
  };

  const base64ToFile = (dataURI: string, fileName: string) => {
    const base64String = dataURI.split(',')[1];
    const binaryString = window.atob(base64String);
    const len = binaryString.length;
    const byteArray = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      byteArray[i] = binaryString.charCodeAt(i);
    }
    const blob = new Blob([byteArray], { type: 'image/png' });
    const filename = fileName.replace(/\.[^/.]+$/, '') + '.png';
    return new File([blob], filename, { type: 'image/png' });
  };
  const getFileNameFromUrl = (url: string): string => {
    const parts = url.split('/');
    return parts[parts.length - 1];
  };

  const campaignId = params?.get('id') || '';

  const onClickPublish = async (
    publishedNow: boolean,
    customerIds?: string[],
    id?: string
  ) => {
    const formData = new FormData();
    const campaignData = getCampaignDetailsResponse?.data?.data;
    //@ts-ignore
    formData.append('sendNow', publishedNow);
    formData.append('name', campaignData?.campaignName ?? '');
    formData.append('description', campaignData?.description ?? '');
    formData.append('type', campaignData?.type ?? '');
    formData.append('imagePreview', campaignData?.productView ?? '');

    if (customerIds && !_.isEmpty(customerIds)) {
      customerIds?.forEach((id) => {
        formData.append('customerIds[]', id);
      });
    }

    if (productIds && !_.isEmpty(productIds)) {
      productIds?.forEach((id) => {
        formData.append('productVariants[]', id);
      });
    }

    if (campaignData?.source && !_.isEmpty(campaignData?.source)) {
      const dataURI: any = await convertImageUrlToBase64(campaignData?.source);
      const file = base64ToFile(
        dataURI ?? '',
        getFileNameFromUrl(campaignData?.source) ?? 'image'
      );

      formData.append('files', file);
    }

    formData.append('id', campaignId);

    await createCampaign({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: formData,
    });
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
    setProductIds,
    onClickPublish,
    successModal,
    setSuccessModal,
    warningModal,
    setWarningModal,
    campaignId,
    getCampaignDetails,
  };
};

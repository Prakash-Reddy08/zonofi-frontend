import {
  getCampaignData,
  useAppSelector,
  usePublishCampaignMutation,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useCampaignTypeSelection = () => {
  const [publishCampaign, publishCampaignResponse] =
    usePublishCampaignMutation();
  const navigate = useNavigate();
  const [open, setIsOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [isTrialCustomer, setIsTrialCustomer] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState(false);
  const campaignData = useAppSelector(getCampaignData);
  const [lottieIndex, setLottieIndex] = useState(0);
  const workspaceId = useAppSelector(getWorkspaceId);

  const lotties = [
    'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/business-woman-working-on-laptop.json',
    'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/Publishing.json',
    'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/loader.json',
    'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/Sending.json',
    'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/success.json',
  ];

  const handleLottieComplete = () => {
    if (lottieIndex < lotties.length - 1) {
      setLottieIndex((prev) => prev + 1);
    } else {
      setSuccessModal(false);
      navigate(ALL_ROUTES.WHATSAPP_CAMPAIGN_SIMULATOR_PAGE.path);
      setLottieIndex(0);
    }
  };

  const onClickPublish = (
    sendAll: boolean,
    campaignId: string,
    customerIds?: string[]
  ) => {
    publishCampaign({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      body: {
        campaignId,
        ...(customerIds && !_.isEmpty(customerIds) ? { customerIds } : {}),
        ...(sendAll ? { sendAll: true } : {}),
      },
    });
  };

  useEffect(() => {
    if (!campaignData?.isSubscribed) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, []);

  return {
    campaignData,
    open,
    setIsOpen,
    handleLottieComplete,
    drawerOpen,
    setDrawerOpen,
    isPopupOpen,
    setIsPopupOpen,
    isTrialCustomer,
    setIsTrialCustomer,
    successModal,
    setSuccessModal,
    onClickPublish,
    lotties,
    lottieIndex,
    navigate,
  };
};

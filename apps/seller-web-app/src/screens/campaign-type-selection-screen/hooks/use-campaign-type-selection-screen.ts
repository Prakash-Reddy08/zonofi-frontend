/**
 * Campaign Type Selection Screen Hook
 *
 * This hook handles the campaign type selection functionality, including:
 * - Template processing and filtering
 * - Campaign publishing
 * - Navigation between campaign screens
 * - State management for campaign data
 */

// External imports
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Internal imports
import { convertKebabToRegular } from '@zonofi/common';
import {
  getCampaignData,
  useAppSelector,
  usePublishCampaignMutation,
  getWorkspaceId,
  getWorkspace,
  getIsTourActive,
  SelectedTemplate,
  useGetAllCampaignsMutation,
  WhatsappTemplateData,
  CampaignMessage,
  dispatch,
  updateCampaignData,
  useLazyGetCampaignCustomersQuery,
  useLazySearchCustomerQuery,
  updateCurrentChannel,
  getTourDataFromFirbase,
  getActiveChecklistItemIndex,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import {
  updateTourItemsThroughNormalFlow,
  updateTourProgress,
} from '@zonofi/seller-tour-stack';

/**
 * Processes campaign templates and returns filtered template data
 *
 * @param responseData - Raw campaign template data
 * @param templateType - Type of template to filter (ALL, CUSTOM, etc.)
 * @param selectedLanguage - Language filter
 * @param searchKey - Search term for filtering
 * @returns Processed and filtered campaign templates
 */
const getCampaignTemplateResponse = (
  responseData: WhatsappTemplateData[],
  templateType: SelectedTemplate,
  selectedLanguage: string,
  searchKey: string,
) => {
  // Filter templates based on type
  const dataToUse =
    templateType === SelectedTemplate.CUSTOM
      ? responseData?.filter((x) => x?.isCustomized)
      : templateType === SelectedTemplate.ALL
        ? responseData
        : responseData?.filter((x) => !x?.isCustomized);

  // Process each template
  const data =
    dataToUse?.map((campaign) => {
      // Extract template components
      const headerBody = campaign?.components?.find(
        (x) => x?.type === 'HEADER',
      );
      const campaignBody = campaign?.components?.find(
        (x) => x?.type === 'BODY',
      );
      const carouselBody = campaign?.components?.find(
        (x) => x?.type === 'CAROUSEL',
      );

      // Process footer
      const footerText =
        campaign?.components?.find((x) => x?.type === 'FOOTER')?.text ?? '';
      const isfooterIncludes =
        !_.isUndefined(footerText) && !_.isEmpty(footerText);

      // Process buttons
      const buttons =
        campaign?.components
          ?.find((x) => x?.type === 'BUTTONS')
          ?.buttons?.map((x) => x?.text) ?? [];

      // Process header details
      const headerDetails = {
        campaignHeaderFormat: headerBody?.format ?? '',
        headerText: headerBody?.text ?? '',
        dataUrl: headerBody?.example?.header_handle?.[0] ?? '',
      };

      // Process body content
      const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];

      const campaignDescription =
        campaignBody?.text.replace(
          /\*?\{\{(\d)\}\}\*?/g,
          (_, index) => bodyTextValues[index - 1],
        ) ?? '';

      // Determine product view type
      const productView = campaign?.isCustomized
        ? 'CUSTOM'
        : campaign?.components?.some((x) => x?.type === 'CAROUSEL') ||
            campaign?.name?.includes('carousel')
          ? 'GALLERY'
          : 'LIST';

      // Process product list for carousel
      const productList =
        carouselBody?.cards?.map((x) => {
          const imgUrl =
            x?.components?.find((y) => y?.type === 'HEADER')?.example
              ?.header_handle?.[0] ?? '';
          const carouselBody_ = x?.components?.find((y) => y?.type === 'BODY');

          const bodyTextValues = carouselBody_?.example?.body_text?.[0] ?? [];
          const carouselButtons =
            x?.components
              ?.find((y) => y?.type === 'BUTTONS')
              ?.buttons?.map((x) => x?.text) ?? [];
          const productDescription =
            x?.components?.find((y) => y?.type === 'BODY')?.text ?? '';

          return {
            imgUrl,
            productDescription: productDescription,
            carouselButtons,
            messages: bodyTextValues?.map((x, index) => ({
              id: `message${index}`,
              value: x,
            })),
          };
        }) ?? [];

      // Process campaign messages
      const messages = (bodyTextValues ?? []).map((value, index) => {
        const key = value.replace(/^{{|}}$/g, '');

        const isPredefined = Object.values(CampaignMessage).includes(
          key as CampaignMessage,
        );

        return {
          id: isPredefined ? key : CampaignMessage.CUSTOM_MESSAGE,
          value: isPredefined ? key : value,
          msgId: isPredefined ? key : `customTemplate${index}`,
          isActive: false,
        };
      });

      // Return processed template data
      return {
        campaignTitle: convertKebabToRegular(
          campaign?.name
            ?.replace('_2_zono_digital_prod_v1', '')
            ?.replace('_zono_digital_qa_v1', '')
            ?.replace('zono_digital_qa', '')
            ?.replace('zono_digital_prod', ''),
        ),
        environment: 'all',
        campaignName: '',
        campaignDescription,
        templateDescription: campaignBody?.text ?? '',
        isfooterIncludes,
        footerText,
        headerDetails,
        buttons,
        productView,
        productList,
        messages,
        template: campaign,
        language: campaign?.language,
      };
    }) ?? [];

  // Apply filters
  let filteredData = data;

  // Filter by language
  if (!_.isEmpty(selectedLanguage)) {
    filteredData = filteredData?.filter(
      (x) => x?.language === selectedLanguage,
    );
  }

  // Filter by search term
  if (searchKey?.length > 0) {
    filteredData = filteredData?.filter((x) =>
      x?.campaignTitle
        ?.toLowerCase()
        ?.replace(/\s/g, '')
        ?.includes(searchKey?.toLowerCase()?.replace(/\s/g, '')),
    );
  }

  // Filter by template type
  if (templateType === SelectedTemplate.CAROUSEL) {
    return filteredData?.filter((x) => x?.productView === 'GALLERY');
  } else if (templateType === SelectedTemplate.ONE_FRAME) {
    return filteredData?.filter((x) => x?.productView === 'LIST');
  } else {
    return filteredData;
  }
};

/**
 * Main hook for campaign type selection functionality
 *
 * @returns An object containing state values and functions for the campaign type selection screen
 */
export const useCampaignTypeSelection = () => {
  // API hooks
  const [publishCampaign] = usePublishCampaignMutation();
  const [getCampaignList, campaignListResponse] = useGetAllCampaignsMutation();
  const [getCampaignCustomersReq, getCampaignCustomersRes] =
    useLazyGetCampaignCustomersQuery();
  const [getCustomerDetailsReq, getCustomerDetailsRes] =
    useLazySearchCustomerQuery();

  // Navigation
  const navigate = useNavigate();

  // Selectors for global state
  const campaignData = useAppSelector(getCampaignData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceData = useAppSelector(getWorkspace);
  const workspace = useAppSelector(getWorkspace);
  const isTourActive = useAppSelector(getIsTourActive);

  // Local state
  const [open, setIsOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [isTrialCustomer, setIsTrialCustomer] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState(false);
  const [lottieIndex, setLottieIndex] = useState(0);
  const [openWabaSetupNudgeModal, setOpenWabaSetupNudgeModal] = useState(false);
  const [selectedCampaignAction, setSelectedCampaignAction] = useState<
    'whatsApp' | 'CTWA'
  >();

  // Derived values
  const isActiveWaba =
    workspaceData?.whatsappConfigs?.length > 0 &&
    workspaceData?.whatsappConfigs?.filter((x) => x.provider === 'redington')
      ?.length > 0;

  const lotties =
    selectedCampaignAction === 'whatsApp'
      ? [
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/business-woman-working-on-laptop.json',
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/Publishing.json',
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/Sending.json',
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/success_new.json',
        ]
      : [
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/business-woman-working-on-laptop.json',
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/Publishing.json',
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/loader.json',
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/success_new.json',
        ];

  /**
   * Handles the completion of a lottie animation
   */
  const handleLottieComplete = () => {
    if (lottieIndex < lotties.length - 1) {
      setLottieIndex((prev) => prev + 1);
    } else {
      setSuccessModal(false);
      if (selectedCampaignAction === 'whatsApp') {
        navigate(ALL_ROUTES.WHATSAPP_CAMPAIGN_SIMULATOR_PAGE.path);
      } else {
        navigate(ALL_ROUTES.FACEBOOK_CAMPAIGN_SIMULATOR_PAGE.path);
      }
      setLottieIndex(0);
    }
  };

  /**
   * Publishes a campaign
   *
   * @param sendAll - Whether to send to all customers
   * @param campaignId - ID of the campaign to publish
   * @param customerIds - Optional array of customer IDs to send to
   */
  const onClickPublish = (
    sendAll: boolean,
    campaignId: string,
    customerIds?: string[],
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
    getCampaignCustomersReq({
      id: campaignId,
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      pageNo: 1,
      pageSize: 20,
    });
  };

  /**
   * Updates campaign data properties
   *
   * @param key - Property key to update
   * @param val - New value
   */
  const onChange = (key: string, val: unknown) => {
    dispatch(updateCampaignData({ ...campaignData, [key]: val }));
  };

  /**
   * Process campaign data when API response is successful
   */
  useEffect(() => {
    if (campaignListResponse?.data && campaignListResponse?.isSuccess) {
      // Find trial campaign or use first available
      const data_ =
        campaignListResponse?.data?.data?.find((x) =>
          x?.name?.includes('Trial'),
        ) ?? campaignListResponse?.data?.data?.[0];

      // Process template data
      const data = getCampaignTemplateResponse(
        [data_.template],
        SelectedTemplate.ALL,
        'en',
        '',
      );

      // Update campaign data
      onChange('messages', data?.[0]?.messages);
      onChange('selectedCampaignId', data_.id);
      dispatch(
        updateCampaignData({ ...campaignData, selectedCampaignId: data_.id }),
      );
    }
  }, [campaignListResponse]);

  /**
   * Fetch campaign list if none is selected
   */
  React.useEffect(() => {
    if (!campaignData?.selectedCampaignId) {
      navigate(ALL_ROUTES.JTBD_CREATE_CAMPAIGN.path);
      // getCampaignList({
      //   sellerWorkspaceId: workspace.id,
      //   workspaceId: workspace.id,
      //   body: {
      //     imagePreview: ['LIST'],
      //   },
      //   params: {},
      // });
    }
  }, [campaignData]);

  /**
   * Initial setup for subscription status
   */
  useEffect(() => {
    if (!campaignData?.isSubscribed) {
      setIsOpen(true);
    } else {
      setOpenWabaSetupNudgeModal(!isActiveWaba);
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    if (getCampaignCustomersRes?.isSuccess && getCampaignCustomersRes?.data) {
      const data = getCampaignCustomersRes?.data?.data;
      const customerId = data?.customers?.[0]?.inviteId ?? '';

      getCustomerDetailsReq({
        workspaceId: workspace?.id,
        inviteId: customerId,
        includeCFA: false,
        includeInactive: false,
      });
    }
  }, [getCampaignCustomersRes]);

  useEffect(() => {
    if (getCustomerDetailsRes?.isSuccess) {
      dispatch(
        updateCurrentChannel(getCustomerDetailsRes?.data?.inviteId ?? ''),
      );
    }
  }, [getCustomerDetailsRes]);

  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

  React.useEffect(() => {
    if (successModal) {
      if (isTourActive) {
        const checklistItemId = tourDataFromFirebase?.find(
          (tour) => tour.order === activeChecklistItemIndex,
        )?.id;
        checklistItemId && updateTourProgress(checklistItemId);
      } else {
        updateTourItemsThroughNormalFlow(isTourActive, tourDataFromFirebase, 8);
      }
    }
  }, [successModal]);

  // Return all values and functions needed by the component
  return {
    isTourActive,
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
    selectedCampaignAction,
    setSelectedCampaignAction,
    openWabaSetupNudgeModal,
    setOpenWabaSetupNudgeModal,
  };
};

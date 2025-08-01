import { convertKebabToRegular } from '@zonofi/common';
import {
  getCampaignData,
  useAppSelector,
  usePublishCampaignMutation,
  getWorkspaceId,
  getWorkspace,
  getIsTourActive,
  campaignInitialState,
  CampaignDataProps,
  SelectedTemplate,
  CampaignTemplate,
  useGetAllCampaignsMutation,
  WhatsappTemplateData,
  CampaignMessage,
  dispatch,
  updateCampaignData,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const getCampaignTemplateResponse = (
  responseData: WhatsappTemplateData[],
  templateType: SelectedTemplate,
  selectedLanguage: string,
  searchKey: string
) => {
  let dataToUse =
    templateType === SelectedTemplate.CUSTOM
      ? responseData?.filter((x) => x?.isCustomized)
      : templateType === SelectedTemplate.ALL
      ? responseData
      : responseData?.filter((x) => !x?.isCustomized);

  const data =
    dataToUse?.map((campaign) => {
      const headerBody = campaign?.components?.find(
        (x) => x?.type === 'HEADER'
      );
      const campaignBody = campaign?.components?.find(
        (x) => x?.type === 'BODY'
      );
      const carouselBody = campaign?.components?.find(
        (x) => x?.type === 'CAROUSEL'
      );
      const footerText =
        campaign?.components?.find((x) => x?.type === 'FOOTER')?.text ?? '';
      const isfooterIncludes =
        !_.isUndefined(footerText) && !_.isEmpty(footerText);

      const buttons =
        campaign?.components
          ?.find((x) => x?.type === 'BUTTONS')
          ?.buttons?.map((x) => x?.text) ?? [];

      const headerDetails = {
        campaignHeaderFormat: headerBody?.format ?? '',
        headerText: headerBody?.text ?? '',
        dataUrl: headerBody?.example?.header_handle?.[0] ?? '',
      };

      const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];

      const campaignDescription =
        campaignBody?.text.replace(
          /\*?\{\{(\d)\}\}\*?/g,
          (_, index) => bodyTextValues[index - 1]
        ) ?? '';
      const productView = campaign?.isCustomized
        ? 'CUSTOM'
        : campaign?.components?.some((x) => x?.type === 'CAROUSEL') ||
          campaign?.name?.includes('carousel')
        ? 'GALLERY'
        : 'LIST';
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

      const messages = (bodyTextValues ?? []).map((value, index) => {
        const key = value.replace(/^{{|}}$/g, '');

        const isPredefined = Object.values(CampaignMessage).includes(
          key as CampaignMessage
        );

        return {
          id: isPredefined ? key : CampaignMessage.CUSTOM_MESSAGE,
          value: isPredefined ? key : value,
          msgId: isPredefined ? key : `customTemplate${index}`,
          isActive: false,
        };
      });

      const messages_ = campaignBody?.example?.body_text?.[0] ?? [];
      return {
        campaignTitle: convertKebabToRegular(
          campaign?.name
            ?.replace('_2_zono_digital_prod_v1', '')
            ?.replace('_zono_digital_qa_v1', '')
            ?.replace('zono_digital_qa', '')
            ?.replace('zono_digital_prod', '')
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
        laguage: campaign?.language,
      };
    }) ?? [];

  let filteredData = data;

  if (!_.isEmpty(selectedLanguage)) {
    filteredData = filteredData?.filter((x) => x?.laguage === selectedLanguage);
  }
  if (searchKey?.length > 0) {
    filteredData = filteredData?.filter((x) =>
      x?.campaignTitle
        ?.toLowerCase()
        ?.replace(/\s/g, '')
        ?.includes(searchKey?.toLowerCase()?.replace(/\s/g, ''))
    );
  }

  if (templateType === SelectedTemplate.CAROUSEL) {
    return filteredData?.filter((x) => x?.productView === 'GALLERY');
  } else if (templateType === SelectedTemplate.ONE_FRAME) {
    return filteredData?.filter((x) => x?.productView === 'LIST');
  } else {
    return filteredData;
  }
};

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
  const [openWabaSetupNudgeModal, setOpenWabaSetupNudgeModal] = useState(false);
  const [selectedCampaignAction, setSelectedCampaignAction] = useState<
    'whatsApp' | 'CTWA'
  >();

  const workspaceData = useAppSelector(getWorkspace);
  const isTourActive = useAppSelector(getIsTourActive);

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
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/success.json',
        ]
      : [
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/business-woman-working-on-laptop.json',
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/Publishing.json',
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/loader.json',
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/lotties/success.json',
        ];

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
  const [selectedTemplate, setSelectedTemplate] = useState<CampaignTemplate>();

  const [getCampaignList, campaignListResponse] = useGetAllCampaignsMutation();
  const [campaignDataInPage, setCampaignDataInPage] =
    useState<CampaignDataProps>(campaignInitialState);
  const onChange = (key: string, val: any) => {
    setCampaignDataInPage((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };
  useEffect(() => {
    if (campaignListResponse?.data && campaignListResponse?.isSuccess) {
      const data_ =
        campaignListResponse?.data?.data?.find((x) =>
          x?.name?.includes('Trial')
        ) ?? campaignListResponse?.data?.data?.[0];
      const data = getCampaignTemplateResponse(
        [data_.template],
        SelectedTemplate.ALL,
        'en',
        ''
      );
      onChange('messages', data?.[0]?.messages);
      onChange('selectedCampaignId', data_.id);
      dispatch(
        updateCampaignData({ ...campaignData, selectedCampaignId: data_.id })
      );
      setSelectedTemplate(data?.[0]);
    }
  }, [campaignListResponse]);
  const workspace = useAppSelector(getWorkspace);
  React.useEffect(() => {
    if (!campaignData?.selectedCampaignId) {
      getCampaignList({
        sellerWorkspaceId: workspace.id,
        workspaceId: workspace.id,
        body: {
          imagePreview: ['LIST'],
        },
        params: {},
      });
    }
  }, [campaignData]);

  useEffect(() => {
    if (!campaignData?.isSubscribed) {
      setIsOpen(true);
    } else {
      setOpenWabaSetupNudgeModal(!isActiveWaba);
      setIsOpen(false);
    }
  }, []);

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

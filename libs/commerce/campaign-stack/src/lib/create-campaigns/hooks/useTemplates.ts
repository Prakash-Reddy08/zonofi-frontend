import { getConfigValue } from '@zonofi/common';
import {
  useAppSelector,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  SelectedTemplate,
  CampaignMessage,
  getSearchKey,
  useGetCampaignCustomTemplatesMutation,
  useLazyListMessageBotsQuery,
  updateSearchActive,
  updateSearchKey,
  dispatch,
  CampaignActionType,
} from '@zonofi/seller-rtk-store';

export interface BotLibraryList {
  id: string;
  header: string;
  tag: string[];
  clone: boolean;
  icon: string;
  description: string;
}

import React, { useEffect, useState } from 'react';
import { convertKebabToRegular } from '@zonofi/common';
import _ from 'lodash';
export const useTemplates = (
  actionType: CampaignActionType,
  currentStep: string
) => {
  const [getCustomTemplatesAPI, getCustomTemplatesResponse] =
    useGetCampaignCustomTemplatesMutation();
  const [listBotsAPI, listBotsAPIResponse] = useLazyListMessageBotsQuery();

  const searchText = useAppSelector(getSearchKey);

  const [selectedTemplate, setSelectedTemplate] =
    React.useState<SelectedTemplate>(SelectedTemplate.ALL);
  const [templateData, setTemplateData] = useState<any[]>([]);

  const [selectedLanguage, setSelectedLanguage] = useState('');

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isProdEnv = getConfigValue('APP_ENV') === 'PROD';

  const [languagePopup, setLanguagePopup] = useState(false);

  const [journeyActiveTab, setJourneyActiveTab] = React.useState<
    'Default' | 'Custom'
  >('Custom');

  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;

  const getTemplates = () => {
    getCustomTemplatesAPI({ sellerWorkspaceId, searchName: 'campaign' });
  };
  React.useEffect(() => {
    if (
      actionType === CampaignActionType.TEMPLATE_VIEW ||
      currentStep === 'Templates'
    ) {
      getTemplates();
    }
  }, [actionType, currentStep]);

  const templates = [
    SelectedTemplate.ALL,
    SelectedTemplate.ONE_FRAME,
    SelectedTemplate.CAROUSEL,
    SelectedTemplate.CUSTOM,
  ];

  useEffect(() => {
    listBotsAPI({
      sellerWorkspaceId: workspaceId,
      includeAdditionalSettings: true,
      includeAnalytics: true,
      ...(journeyActiveTab === 'Default'
        ? { isPlatForm: true, isTemplate: true }
        : {}),
    });
  }, [journeyActiveTab]);

  const getCampaignTemplateResponse = (
    templateType: SelectedTemplate,
    selectedLanguage: string,
    searchKey: string
  ) => {
    const approvedCampaigns =
      getCustomTemplatesResponse?.data?.filter(
        (x) => x?.status !== 'REJECTED'
      ) ?? [];
    let dataToUse =
      templateType === SelectedTemplate.CUSTOM
        ? approvedCampaigns?.filter((x) => x?.isCustomized)
        : templateType === SelectedTemplate.ALL
          ? approvedCampaigns
          : approvedCampaigns?.filter((x) => !x?.isCustomized);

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
            const carouselBody_ = x?.components?.find(
              (y) => y?.type === 'BODY'
            );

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
            value: isPredefined ? key : '',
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

    if (!_.isEmpty(selectedLanguage) && selectedLanguage !== 'all') {
      filteredData = filteredData?.filter(
        (x) => x?.laguage === selectedLanguage
      );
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

  useEffect(() => {
    if (
      getCustomTemplatesResponse?.isSuccess &&
      getCustomTemplatesResponse?.data
    ) {
      setTemplateData(
        getCampaignTemplateResponse(selectedTemplate, selectedLanguage, '')
      );
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
    }
  }, [getCustomTemplatesResponse, selectedLanguage, selectedTemplate]);

  const handleKeyEnter = (searchKey: string) => {
    setTemplateData(
      getCampaignTemplateResponse(selectedTemplate, selectedLanguage, searchKey)
    );
  };

  const botLibraryData = {
    botLibraryList: listBotsAPIResponse?.data?.data?.map((eachBot) => {
      return {
        id: eachBot?.id,
        icon: eachBot?.icon ?? '',
        header: eachBot?.name ?? '',
        description: eachBot?.description ?? '',
        tag: eachBot?.tags ?? [],
        clone: eachBot?.isClosed,
      };
    }),
    isLoading: listBotsAPIResponse?.isLoading,
    isError: listBotsAPIResponse?.isError,
  };

  return {
    templateData,
    selectedTemplate_: selectedTemplate,
    setSelectedTemplate_: setSelectedTemplate,
    isTemplatesLoading: getCustomTemplatesResponse?.isLoading,
    isNoRecords:
      getCustomTemplatesResponse?.data?.length === 0 ||
      _.isUndefined(getCustomTemplatesResponse?.data),
    templates,
    languagePopup,
    setLanguagePopup,
    selectedLanguage,
    setSelectedLanguage,
    handleKeyEnter,
    getTemplates,
    botLibraryData,
    journeyActiveTab,
    setJourneyActiveTab,
  };
};

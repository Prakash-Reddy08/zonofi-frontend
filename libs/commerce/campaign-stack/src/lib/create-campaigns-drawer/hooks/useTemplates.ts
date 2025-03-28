import { getConfigValue } from '@zonofi/common';
import {
  useAppSelector,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  useGetWhatsappTemplatesMutation,
  SelectedTemplate,
  CampaignMessage,
  useGetCampaignCustomTemplatesMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { convertKebabToRegular } from '@zonofi/common';
import _ from 'lodash';
export const useTemplates = () => {
  const [getTemplatesAPI, getTemplatesResponse] =
    useGetWhatsappTemplatesMutation();
  const [getCustomTemplatesAPI, getCustomTemplatesResponse] =
    useGetCampaignCustomTemplatesMutation();

  const [selectedTemplate, setSelectedTemplate] =
    React.useState<SelectedTemplate>(SelectedTemplate.ALL);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isProdEnv = getConfigValue('APP_ENV') === 'PROD';

  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;
  React.useEffect(() => {
    getTemplatesAPI({ sellerWorkspaceId, name: 'campaign' });
    getCustomTemplatesAPI({ sellerWorkspaceId, searchName: 'campaign' });
  }, []);
  const templates = [
    SelectedTemplate.ALL,
    SelectedTemplate.ONE_FRAME,
    SelectedTemplate.CAROUSEL,
    SelectedTemplate.CUSTOM,
  ];
  const getCampaignTemplateResponse = (templateType: SelectedTemplate) => {
    const getAllTemplates = () => {
      if (getTemplatesResponse?.data && getCustomTemplatesResponse?.data) {
        return [
          ...getTemplatesResponse?.data,
          ...getCustomTemplatesResponse?.data,
        ];
      } else if (getTemplatesResponse?.data) {
        return getTemplatesResponse?.data;
      } else if (getCustomTemplatesResponse?.data) {
        return getCustomTemplatesResponse?.data;
      } else {
        return [];
      }
    };
    const dataToUse =
      templateType === SelectedTemplate.CUSTOM
        ? getCustomTemplatesResponse?.data
        : templateType === SelectedTemplate.ALL
        ? getAllTemplates()
        : getTemplatesResponse?.data;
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
       const footerText = campaign?.components?.find(
        (x) => x?.type === 'FOOTER'
      )?.text 
        const isfooterIncludes = !_.isUndefined(footerText) && !_.isEmpty(footerText)

        const buttons =  campaign?.components?.find(
          (x) => x?.type === 'BUTTONS'
        )?.buttons?.map((x) => x?.text) ?? []


        const headerDetails = {
          campaignHeaderFormat : headerBody?.format ?? '', 
          headerText: '', 
          dataUrl: headerBody?.example?.header_handle?.[0] ?? '',
        }
        

        const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];

        const campaignDescription =
          campaignBody?.text.replace(
            /\*?\{\{(\d)\}\}\*?/g,
            (_, index) => bodyTextValues[index - 1]
          ) ?? '';
        const productView =
          campaign?.components?.some((x) => x?.type === 'CAROUSEL') ||
          campaign?.name?.includes('carousel')
            ? 'GALLERY'
            : campaign?.isCustomized
            ? 'CUSTOM'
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
            const productDescription =
              x?.components?.find((y) => y?.type === 'BODY')?.text ?? '';

            return {
              imgUrl,
              productDescription: productDescription,
              messages: bodyTextValues?.map((x, index) => ({
                id: `message${index}`,
                value: x,
              })),
            };
          }) ?? [];

        const messages = campaignBody?.example?.body_text?.[0]
          ? campaignBody?.example?.body_text?.[0]?.map((value, index) => ({
              id: Object.values(CampaignMessage)?.includes(
                value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
              )
                ? value?.replace('{{', '')?.replace('}}', '')
                : CampaignMessage.CUSTOM_MESSAGE,
              value: Object.values(CampaignMessage)?.includes(
                value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
              )
                ? value?.replace('{{', '')?.replace('}}', '')
                : '',
              msgId: Object.values(CampaignMessage)?.includes(
                value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
              )
                ? value?.replace('{{', '')?.replace('}}', '')
                : value === '{{custom}}'
                ? `customTemplate${index}`
                : '',
              isActive: false,
            }))
          : [];
        const messages_ = campaignBody?.example?.body_text?.[0] ?? [];
        return {
          campaignTitle: convertKebabToRegular(
            campaign?.name
              ?.replace('_2_zono_digital_prod_v1', '')
              ?.replace('_zono_digital_qa_v1', '')
              ?.replace('zono_digital_qa', '')
              ?.replace('zono_digital_prod', '')
          ),
          environment: campaign?.name?.includes('prod')
            ? 'prod'
            : campaign?.name?.includes('qa')
            ? 'qa'
            : 'all',
          
          campaignName: '',
          campaignDescription,
          templateDescription: campaignBody?.text ?? '',
          isfooterIncludes,
          headerDetails, 
          buttons,
          productView,
          productList,
          messages,
          template: campaign,
        };
      }) ?? [];
    const filteredData = isProdEnv
      ? data?.filter(
          (x) => x?.environment === 'prod' || x?.environment === 'all'
        )
      : data?.filter(
          (x) => x?.environment === 'qa' || x?.environment === 'all'
        );
    if (templateType === SelectedTemplate.CAROUSEL) {
      return filteredData?.filter((x) => x?.productView === 'GALLERY');
    } else if (templateType === SelectedTemplate.ONE_FRAME) {
      return filteredData?.filter((x) => x?.productView === 'LIST');
    } else {
      return filteredData;
    }
  };

  return {
    templateData: getCampaignTemplateResponse(selectedTemplate),
    selectedTemplate,
    setSelectedTemplate,
    isTemplatesLoading: getTemplatesResponse?.isLoading,
    templates,
  };
};

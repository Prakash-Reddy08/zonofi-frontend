import {
  useAppSelector,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  useGetWhatsappTemplatesMutation,
  SelectedTemplate,
  CampaignMessage,
} from '@zonofi/seller-rtk-store';
import React from 'react';

export const useTemplates = () => {
  const [getTemplatesAPI, getTemplatesResponse] =
    useGetWhatsappTemplatesMutation();
  const [selectedTemplate, setSelectedTemplate] =
    React.useState<SelectedTemplate>(SelectedTemplate.ALL);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;
  React.useEffect(() => {
    getTemplatesAPI({ sellerWorkspaceId, name: 'campaign' });
  }, []);
  const templates = [
    SelectedTemplate.ALL,
    SelectedTemplate.ONE_FRAME,
    SelectedTemplate.CAROUSEL,
  ];
  const getCampaignTemplateResponse = (templateType: SelectedTemplate) => {
    const data =
      getTemplatesResponse?.data?.map((campaign) => {
        const headerBody = campaign?.components?.find(
          (x) => x?.type === 'HEADER'
        );
        const campaignBody = campaign?.components?.find(
          (x) => x?.type === 'BODY'
        );

        const carouselBody = campaign?.components?.find(
          (x) => x?.type === 'CAROUSEL'
        );

        const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];
        const campaignDescription =
          campaignBody?.text.replace(
            /\*?\{\{(\d)\}\}\*?/g,
            (_, index) => bodyTextValues[index - 1]
          ) ?? '';
        const productView = campaign?.components?.some(
          (x) => x?.type === 'CAROUSEL'
        )
          ? 'GALLERY'
          : 'LIST';
        const imageUri = headerBody?.example?.header_handle?.[0] ?? '';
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
              x?.components
                ?.find((y) => y?.type === 'BODY')
                ?.text?.replace(
                  /\*?\{\{(\d)\}\}\*?/g,
                  (_, index) => bodyTextValues[index - 1]
                ) ?? '';
 
            return {
              imgUrl,
              productDescription : productDescription?.replace('_Get instant quote!_ 🛒', ''),
            };
          }) ?? [];
        return {
          //
          campaignName: campaign?.name,
          campaignDescription,
          templateDescription: campaignBody?.text ?? '',
          productView,
          imageUri,
          productList,
          messages: campaignBody?.example?.body_text?.[0]
            ? campaignBody?.example?.body_text?.[0]?.map((value, index) => ({
                id: Object.values(CampaignMessage)?.includes(
                  value as CampaignMessage
                )
                  ? value
                  : CampaignMessage.CUSTOM_MESSAGE,
                value : '',
                msgId: `message${index + 1}`
              }))
            : [],
          template: campaign,
        };
      }) ?? [];
    if (templateType === SelectedTemplate.CAROUSEL) {
      return data?.filter((x) => x?.productView === 'GALLERY');
    } else if (templateType === SelectedTemplate.ONE_FRAME) {
      return data?.filter((x) => x?.productView === 'LIST');
    } else {
      return data;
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

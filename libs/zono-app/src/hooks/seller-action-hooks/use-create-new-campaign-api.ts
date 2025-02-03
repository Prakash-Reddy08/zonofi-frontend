import { useState, useCallback } from 'react';
import {
  store,
  getToken,
  getWorkspaceId,
  useAppSelector,
  WhatsappTemplateData,
  getSelectedPrincipalAccount,
  CreateCampaignResponse,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';
import ReactNativeBlobUtil from 'react-native-blob-util';

export interface NewCreateCampaignProps {
  mediafile?: { path: string; type: string } | null;
  campaignName?: string;
  campaignType?: string;
  productIds?: number[];
  customerIds?: string[];
  sendNow: boolean;
  imagePreview?: string;
  template?: WhatsappTemplateData;
  campaignId?: string;
  ctwaInfo?: {
    adId: string;
    postId: string;
  };
  startDateTime?: string;
  endDateTime?: string;
}

export const useNewCreateCampaignApi = () => {
  const [isLoading, setIsLoading] = useState(false);
  const accessToken = getToken(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  const createCampaignViaTemplate = useCallback(
    async (
      {
        mediafile,
        campaignName,
        campaignType,
        productIds,
        customerIds,
        sendNow,
        imagePreview,
        template,
        campaignId,
        ctwaInfo,
        startDateTime,
        endDateTime,
      }: NewCreateCampaignProps,
      onSuccess: (response: CreateCampaignResponse) => void,
      onError: (error: any) => void
    ) => {
      setIsLoading(true);
      const apiUrl = `${getConfigValue(
        'API_ENDPOINT'
      )}hub/commerce-v2/campaigns/${workspaceId}?sellerWorkspaceId=${
        selectedPrincipal?.principalWorkspaceId || workspaceId
      }`;
      const { path = '', type = '' } = mediafile ?? {};

      try {
        const formData = [
          { name: 'sendNow', data: String(sendNow) },
          ...(campaignName
            ? [{ name: 'name', data: String(campaignName) }]
            : []),
          ...(campaignType
            ? [{ name: 'type', data: String(campaignType) }]
            : []),
          ...(imagePreview
            ? [{ name: 'imagePreview', data: String(imagePreview) }]
            : []),
          ...(path
            ? [
                {
                  name: 'files',
                  filename: `temp.${type?.split('/')[1]}`,
                  type: type,
                  data: ReactNativeBlobUtil.wrap(
                    String(path?.replace('file://', ''))
                  ),
                },
              ]
            : []),
          ...(productIds
            ? productIds.map((id) => ({
                name: 'productVariants[]',
                data: String(id),
              }))
            : []),
          ...(customerIds
            ? customerIds.map((id) => ({
                name: 'customerIds[]',
                data: String(id),
              }))
            : []),
          ...(template
            ? [{ name: 'template', data: JSON.stringify(template) }]
            : []),
          ...(campaignId ? [{ name: 'id', data: String(campaignId) }] : []),
          ...(ctwaInfo?.adId && ctwaInfo?.postId
            ? [
                { name: 'adId', data: String(ctwaInfo?.adId) },
                { name: 'postId', data: String(ctwaInfo?.postId) },
              ]
            : []),
          ...(startDateTime && endDateTime
            ? [
                { name: 'startDate', data: String(startDateTime) },
                { name: 'endDate', data: String(endDateTime) },
              ]
            : []),
        ];

        console.log('formData=-=-=--=-=-<><>>>', formData);
        const response = await ReactNativeBlobUtil.fetch(
          'POST',
          apiUrl,
          {
            Accept: '*/*',
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'multipart/form-data',
          },
          formData
        );

        const result = await response.json();
        if (result) {
          onSuccess(result);
        }
      } catch (error) {
        onError(error);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return { createCampaignViaTemplate, isLoading };
};

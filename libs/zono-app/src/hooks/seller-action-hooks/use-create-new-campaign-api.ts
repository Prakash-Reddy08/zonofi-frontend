import { useState, useCallback } from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { getConfigValue } from '@zonofi/common';
import {
  getSelectedPrincipalAccount,
  getToken,
  getWorkspaceId,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export interface NewCreateCampaignProps {
  mediafile: { path: string; type: string } | null;
  inputs: { title: string; description: string };
  campaignType: string;
  selectedIds: number[];
  customerIds: string[];
  sendNow: boolean;
  imagePreview: string;
}

export const useNewCreateCampaignApi = () => {
  const [isLoading, setIsLoading] = useState(false);
  const accessToken = getToken(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  const createCampaign = useCallback(
    async (
      {
        mediafile,
        inputs,
        campaignType,
        selectedIds,
        customerIds,
        sendNow,
        imagePreview,
      }: NewCreateCampaignProps,
      onSuccess: (response: any) => void,
      onError: (error: any) => void
    ) => {
      setIsLoading(true);
      const apiUrl = `${getConfigValue(
        'API_ENDPOINT'
      )}hub/commerce-v2/campaigns/${workspaceId}?sellerWorkspaceId=${
        selectedPrincipal?.principalWorkspaceId || workspaceId
      }`;

      const cntType = mediafile?.type;
      const filePath = mediafile?.path?.replace('file://', '');

      try {
        const formData = [
          { name: 'name', data: String(inputs.title) },
          { name: 'description', data: String(inputs.description) },
          { name: 'type', data: String(campaignType) },
          { name: 'sendNow', data: String(sendNow) },
          { name: 'imagePreview', data: String(imagePreview) },
          {
            name: 'files',
            filename: `temp.${cntType?.split('/')[1]}`,
            type: cntType,
            data: ReactNativeBlobUtil.wrap(String(filePath)),
          },
          ...selectedIds.map((id) => ({
            name: 'productVariants[]',
            data: String(id),
          })),
          ...customerIds.map((id) => ({
            name: 'customerIds[]',
            data: String(id),
          })),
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

  return { createCampaign, isLoading };
};

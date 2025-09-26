import { useState, useEffect } from 'react';
import { isNull } from 'lodash';
import {
  useCreateCampaignMutation,
  useUploadWorkspaceDocumentsMutation,
  showToast,
  ErrorVariants,
  useAppSelector,
  getTemplateCampaignType,
  getTemplateData,
  getBodyPartKeysData,
  WhatsappTemplateData,
  dispatch,
  getWorkspaceId,
  getCurrentChannel,
} from '@zonofi/seller-rtk-store';
import { UploadToS3 } from '@zonofi/common';
import { updateTemplateWithHighlightedKeys } from '../../helper';
import { getBase64FileData } from '../../../helpers';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../../../constants';
import { TemplateTypeEnum } from '../../../types';
import { Strings } from '../../../locales';

interface useCreateCampaignApiProps {
  campaignName: string;
  mediaFile: { path: string; type: string } | null;
  isEdit?: boolean;
}

export const useCreateCampaignApi = ({
  campaignName,
  mediaFile,
  isEdit = false,
}: useCreateCampaignApiProps) => {
  const navigation = useNavigation();
  const [createLoadingState, setCreateLoadingState] = useState(false);
  const [isMediaUploaded, setIsMediaUploaded] = useState(false);
  const templateCampaignType = useAppSelector(getTemplateCampaignType);
  const templateData = useAppSelector(getTemplateData);
  const highlightedKeysData = useAppSelector(getBodyPartKeysData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const { sellerWorkspaceId } = channel || {};

  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  const onCreateCampaignPress = async (campaignId?: string, url?: string) => {
    setCreateLoadingState(true);
    const formData = new FormData();
    const updatedTemplate = updateTemplateWithHighlightedKeys(
      templateData as WhatsappTemplateData,
      highlightedKeysData
    );

    formData.append('name', campaignName);
    formData.append('template', JSON.stringify(updatedTemplate));
    formData.append(
      'imagePreview',
      templateCampaignType === TemplateTypeEnum.CAROUSAL ? 'GALLERY' : 'LIST'
    );
    // @ts-ignore
    formData.append('sendNow', false);

    if (campaignId && url) {
      formData.append('id', campaignId);
      formData.append('urls[]', url);
    }

    createCampaign({
      workspaceId,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      body: formData,
    });
  };

  const uploadMediaToS3 = async (
    presignedUrl: string,
    file: typeof mediaFile
  ): Promise<void> => {
    if (!file?.path) return;

    const fileData = await getBase64FileData({
      uri: file.path,
      type: file.type,
    });

    if (presignedUrl && fileData) {
      await UploadToS3(presignedUrl, {
        uri: fileData,
        type: file.type,
      });
    }
  };

  useEffect(() => {
    const handleMediaUpload = async () => {
      try {
        const response = await uploadDocument({
          workspaceId,
          documentType: 'campaigns',
          entityId: createCampaignResponse.data?.id,
          mimeType: 'image/jpeg',
        }).unwrap();

        if (response.presignedUrl) {
          await uploadMediaToS3(response.presignedUrl, mediaFile);
          const url = response.presignedUrl.split('?')[0];
          onCreateCampaignPress(createCampaignResponse.data?.id, url);
          setIsMediaUploaded(true);
        }
      } catch (err) {
        console.error('Media upload failed:', err);
      }
    };

    const handleNavigation = () => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
        screen: ZONOAPPROUTES.CAMPAIGN_PRODUCT_SCREEN,
        params: { campaignId: createCampaignResponse.data?.id, isEdit },
      });
      setCreateLoadingState(false);
    };

    if (
      createCampaignResponse.isSuccess &&
      createCampaignResponse.data &&
      !isNull(mediaFile) &&
      !isMediaUploaded
    ) {
      handleMediaUpload();
    } else if (
      createCampaignResponse.isSuccess &&
      createCampaignResponse.data &&
      isMediaUploaded
    ) {
      handleNavigation();
    } else if (createCampaignResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
      setCreateLoadingState(false);
    }
  }, [createCampaignResponse, mediaFile, isMediaUploaded]);

  return {
    createLoadingState,
    onCreateCampaignPress,
  };
};

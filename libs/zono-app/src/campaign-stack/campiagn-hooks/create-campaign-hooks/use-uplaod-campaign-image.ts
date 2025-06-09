import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';
import {
  CampaignDetails,
  ErrorVariants,
  dispatch,
  showToast,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../../constants';
import ImagePicker, { Options, Image } from 'react-native-image-crop-picker';
import { isIos } from '@zonofi/common';

const imagePickerConfig: Options = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

type MediaFile = {
  path: string;
  type: string;
} | null;

export const useUploadCampaignImage = (campaignDetails?: CampaignDetails) => {
  const { source = '' } = campaignDetails ?? {};
  const [mediaFile, setMediaFile] = useState<MediaFile>(null);

  useEffect(() => {
    if (source) {
      setMediaFile({ path: source, type: 'image/jpg' });
    }
  }, [source]);

  const onUploadImagePress = async () => {
    Keyboard.dismiss();

    try {
      const media: Image = await ImagePicker.openPicker(imagePickerConfig);
      setMediaFile({
        path: isIos() ? String(media.sourceURL) : media.path,
        type: media.mime,
      });
    } catch (error) {
      const errorMessage =
        (error as Error)?.message ||
        (typeof error === 'string' ? error : 'Unknown error');

      if (errorMessage.includes('cancelled')) {
        return;
      }

      // Permission error
      if (errorMessage.includes('permission')) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: Strings.ENABLE_PERMISSION_FROM_SETTINGS,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
        // Linking.openSettings();
        return;
      }

      // Any other error
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: Strings.SOMETHING_WENT_WRONG,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  };

  return {
    mediaFile,
    setMediaFile,
    onUploadImagePress,
  };
};

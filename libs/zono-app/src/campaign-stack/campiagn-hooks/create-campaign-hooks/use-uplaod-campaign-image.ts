import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';
import { Strings } from '../../../constants';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import {
  CampaignDetails,
  ErrorVariants,
  dispatch,
  showToast,
} from '@zonofi/seller-rtk-store';
const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

export const useUploadCampaignImage = (campaignDetails?: CampaignDetails) => {
  const { source = '' } = campaignDetails ?? {};

  const [mediaFile, setMediaFile] = useState<{
    path: string;
    type: string;
  } | null>(null);

  useEffect(() => {
    setMediaFile(source ? { path: String(source), type: 'image/jpg' } : null);
  }, [source]);

  const onUploadImagePress = () => {
    Keyboard.dismiss();
    try {
      ImagePicker.openPicker(imagePickerConfig as Options).then((media) => {
        setMediaFile({
          path: media.path,
          type: media.mime,
        });
      });
    } catch (error) {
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

  return { mediaFile, setMediaFile, onUploadImagePress };
};

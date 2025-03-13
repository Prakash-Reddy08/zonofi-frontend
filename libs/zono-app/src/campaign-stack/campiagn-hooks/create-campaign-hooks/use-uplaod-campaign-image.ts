import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';
import {
  CampaignDetails,
  ErrorVariants,
  dispatch,
  showToast,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../../constants';
import ImagePicker, { Options } from 'react-native-image-crop-picker';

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
    if (source) {
      setMediaFile({ path: source, type: 'image/jpg' });
    }
  }, [source]);

  useEffect(() => {
    return () => {
      ImagePicker.clean();
    };
  }, []);

  const onUploadImagePress = () => {
    Keyboard.dismiss();
    ImagePicker.openPicker(imagePickerConfig as Options)
      .then((media) => {
        setMediaFile({ path: media.path, type: media.mime });
      })
      .catch(() => {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: Strings.SOMETHING_WENT_WRONG,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      });
  };

  return { mediaFile, setMediaFile, onUploadImagePress };
};

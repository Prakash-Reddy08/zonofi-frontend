import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThreadActionModal } from '../../threads-stack';
import { Strings } from '../../constants';
import { SVGS } from '../../assets';
import ImagePicker, { Options, Image } from 'react-native-image-crop-picker';
import { ErrorVariants, dispatch, showToast } from '@zonofi/seller-rtk-store';

interface MediaItem {
  path: string;
  mime: string;
}

interface CollectPaymentModalProps {
  onClose: () => void;
  onUploadPic: (media: MediaItem[]) => void;
}

const imagePickerConfig: Options & { multiple: true } = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  multiple: true,
  maxFiles: 7,
};

export const CollectPaymentModal = React.forwardRef(
  (props: CollectPaymentModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose, onUploadPic } = props;

    const dispatchError = () => {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: Strings.SOMETHING_WENT_WRONG,
          canDisplay: true,
          responseStatus: 'error',
        })
      );
    };

    const processImageResponse = (response: Image | Image[]): MediaItem[] => {
      return Array.isArray(response)
        ? response.map((item) => ({
            path: item.path,
            mime: item.mime,
          }))
        : [
            {
              path: response.path,
              mime: response.mime,
            },
          ];
    };

    const onChooseFromPhotos = async () => {
      try {
        const response = await ImagePicker.openPicker(imagePickerConfig);
        console.log('response=-==-=-=-<>>>', response);
        onUploadPic(processImageResponse(response));
      } catch (error) {
        dispatchError();
      }
    };

    const onTakePhoto = async () => {
      try {
        const response = await ImagePicker.openCamera({
          ...imagePickerConfig,
          multiple: false,
        });
        onUploadPic(processImageResponse(response));
      } catch (error) {
        dispatchError();
      }
    };

    const collectPaymentActions = [
      {
        icon: <SVGS.PhotoBlack />,
        text: Strings.CHOOSE_FROM_PHOTOS,
        onPress: onChooseFromPhotos,
        showLoader: false,
      },
      {
        icon: <SVGS.CameraBlack />,
        text: Strings.TAKE_PHOTO,
        onPress: onTakePhoto,
        showLoader: false,
      },
    ];

    return (
      <ThreadActionModal
        ref={ref}
        onBackdropPress={onClose}
        onLeftTextPress={onClose}
        tittleText={Strings.UPLOAD_PAYMENT}
        threadActionData={collectPaymentActions}
      />
    );
  }
);

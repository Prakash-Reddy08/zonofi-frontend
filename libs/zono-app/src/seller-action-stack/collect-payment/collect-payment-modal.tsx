import React, { Ref, useEffect } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThreadActionModal } from '../../threads-stack';
import { Strings } from '../../constants';
import { SVGS } from '../../assets';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { ErrorVariants, dispatch, showToast } from '@zonofi/seller-rtk-store';

interface CollectPaymentModalProps {
  onClose: () => void;
  onUploadPic: (media: { path: string; mime: string }) => void;
}

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  // compressImageQuality: 0.5,
};

export const CollectPaymentModal = React.forwardRef(
  (props: CollectPaymentModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose, onUploadPic } = props;

    useEffect(() => {
      return () => {
        ImagePicker.clean();
      };
    }, []);

    const dispatchError = () => {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: Strings.SOMETHING_WENT_WRONG,
          canDisplay: true,
          responseStatus: 'error',
        })
      );
      return;
    };

    const onChooseFromPhotos = () => {
      try {
        ImagePicker.openPicker(imagePickerConfig as Options).then(onUploadPic);
      } catch (error) {
        dispatchError();
      }
    };

    const onTakePhoto = () => {
      try {
        ImagePicker.openCamera(imagePickerConfig as Options).then(onUploadPic);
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
        onBackdropPress={() => {
          onClose?.();
        }}
        onLeftTextPress={onClose}
        tittleText={Strings.UPLOAD_PAYMENT}
        threadActionData={collectPaymentActions}
      />
    );
  }
);

import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThreadActionModal } from '../../threads-stack';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { SVGS } from '../../assets';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { ErrorVariants, dispatch, showToast } from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

interface CollectPaymentModalProps {
  onClose: () => void;
}

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.5,
};

export const CollectPaymentModal = React.forwardRef(
  (props: CollectPaymentModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const navigation = useNavigation();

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

    const onUploadPic = async (media: { path: string; mime: string }) => {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.COLLECT_PAYMENT_SCREEN,
        params: {
          fileSource: media?.path,
          contentType: media?.mime,
        },
      });
      onClose();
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

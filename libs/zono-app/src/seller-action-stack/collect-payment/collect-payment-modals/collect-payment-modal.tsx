import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThreadActionModal } from '../../../threads-stack';
import { Strings } from '../../../constants';
import { SVGS } from '../../../assets';
import ImagePicker, { Options, Image } from 'react-native-image-crop-picker';
import { ErrorVariants, dispatch, showToast } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { CollectMediaItem } from '../../../types';

interface CollectPaymentModalProps {
  onClose: () => void;
  onUploadPic: (media: CollectMediaItem[]) => void;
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

    const processImageResponse = (
      response: Image | Image[]
    ): CollectMediaItem[] => {
      const processSingleImage = (item: Image): CollectMediaItem => {
        const date = new Date(Number(item.modificationDate));

        return {
          id: Math.ceil(Math.random() * 1000),
          path: item.path,
          mime: item.mime,
          name: item.filename
            ? String(item.filename)
            : `${Date.now()}.${item.mime.split('/')[1] || 'file'}`,
          date: moment(date).format('DD/MM/YYYY'),
          time: moment(date).format('hh:mm A'),
        };
      };

      return Array.isArray(response)
        ? response.map(processSingleImage)
        : [processSingleImage(response)];
    };

    const onChooseFromPhotos = async () => {
      try {
        const response = await ImagePicker.openPicker(imagePickerConfig);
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

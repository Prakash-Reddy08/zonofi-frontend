import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThreadActionModal } from '../../../threads-stack';
import { Strings } from '../../../constants';
import { SVGS } from '../../../assets';
import ImagePicker, { Options, Image } from 'react-native-image-crop-picker';
import { ErrorVariants, dispatch, showToast } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { CollectMediaItem } from '../../../types';
import { colors } from '../../../styles';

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
    const snapPoints = React.useMemo(() => ['26%'], []);

    const dispatchError = () => {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: Strings.SOMETHING_WENT_WRONG,
          canDisplay: true,
          responseStatus: 'error',
        }),
      );
    };

    const processImageResponse = (
      response: Image | Image[],
    ): CollectMediaItem[] => {
      const processSingleImage = (
        item: Image,
        index: number,
      ): CollectMediaItem => {
        const date = new Date(Number(item.modificationDate));
        const extension = item.mime.split('/')[1] || 'file';

        // Generate unique filename using timestamp, index, and random number
        const filename = item.filename
          ? String(item.filename)
          : `${Date.now()}_${index}_${Math.floor(
              Math.random() * 1000,
            )}.${extension}`;

        return {
          id: Math.ceil(Math.random() * 1000),
          path: item.path,
          mime: item.mime,
          name: filename,
          date: moment(date).format('DD/MM/YYYY'),
          time: moment(date).format('hh:mm A'),
        };
      };

      return Array.isArray(response)
        ? response.map((item, index) => processSingleImage(item, index))
        : [processSingleImage(response, 0)];
    };

    const onChooseFromPhotos = async () => {
      try {
        const response = await ImagePicker.openPicker(imagePickerConfig);
        onUploadPic(processImageResponse(response));
      } catch (error: unknown) {
        if (
          error instanceof Error &&
          !error.message.includes('User cancelled image selection')
        ) {
          dispatchError();
        }
      }
    };

    const onTakePhoto = async () => {
      try {
        const response = await ImagePicker.openCamera({
          ...imagePickerConfig,
          multiple: false,
        });
        onUploadPic(processImageResponse(response));
      } catch (error: unknown) {
        if (
          error instanceof Error &&
          !error.message.includes('User cancelled image selection')
        ) {
          dispatchError();
        }
      }
    };

    const collectPaymentActions = [
      {
        icon: <SVGS.PhotoBlack fill={colors['lightTheme'].black} />,
        text: Strings.CHOOSE_FROM_PHOTOS,
        onPress: onChooseFromPhotos,
        showLoader: false,
      },
      {
        icon: <SVGS.CameraBlack fill={colors['lightTheme'].black} />,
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
        snapPoints={snapPoints}
      />
    );
  },
);

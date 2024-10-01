import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThreadActionModal } from '../../threads-stack';
import { Strings } from '../../constants';
import { SVGS } from '../../assets';

interface CollectPaymentModalProps {
  onClose: () => void;
}

export const CollectPaymentModal = React.forwardRef(
  (props: CollectPaymentModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const onChooseFromPhotos = () => {};

    const onTakePhoto = () => {};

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

import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { ThreadActionModal } from '../threads-stack';
import { colors } from '../styles';

interface UploadMediaModalProps {
  // itemLevel || orderLevel
  onDocumentOpen: () => void;
  onCameraOpen: () => void;
  onGalleryOpen: () => void;
  tittleText?: string;
}

export const UploadMediaModal = React.forwardRef(
  (
    {
      onDocumentOpen,
      onCameraOpen,
      onGalleryOpen,
      tittleText,
    }: UploadMediaModalProps,
    ref: Ref<BottomSheetModal>,
  ) => {
    const snapPoints = React.useMemo(() => ['32%'], []);

    const onClose = () => {
      // @ts-ignore
      ref.current?.close();
    };

    const uploadActions = [
      {
        icon: <SVGS.UploadBlack />,
        text: Strings.UPLOAD_FILE,
        onPress: onDocumentOpen,
      },
      {
        icon: <SVGS.CameraBlack fill={colors['lightTheme'].black} />,
        text: Strings.TAKE_PHOTO,
        onPress: onCameraOpen,
      },
      {
        icon: <SVGS.PhotoBlack fill={colors['lightTheme'].black} />,
        text: Strings.CHOOSE_FROM_PHOTOS,
        onPress: onGalleryOpen,
      },
    ];

    return (
      <ThreadActionModal
        ref={ref}
        onBackdropPress={onClose}
        onLeftTextPress={onClose}
        tittleText={tittleText || Strings.UPLOAD_INVOICE}
        threadActionData={uploadActions}
        snapPoints={snapPoints}
      />
    );
  },
);

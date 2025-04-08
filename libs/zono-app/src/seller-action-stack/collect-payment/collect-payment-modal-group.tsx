import { Ref, forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { CollectMediaItem, CollectPaymentModalRef } from '../../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CollectPaymentModal } from './collect-payment-modals/collect-payment-modal';
import { PaymentFileAction } from './collect-payment-modals/payment-file-action-modal';
import { DeleteFileAction } from './collect-payment-modals/delete-action-modal';
import { ViewImageModal } from './collect-payment-modals/view-image-modal';

interface CollectPaymentModalGroupProps {
  handleUploadPic: (media: CollectMediaItem[]) => void;
  onViewImagePress: () => void;
  onParseImagePress: () => void;
  onConfirmDeletion: () => void;
}

export const CollectPaymentModalGroup = forwardRef(
  (props: CollectPaymentModalGroupProps, ref: Ref<CollectPaymentModalRef>) => {
    const {
      handleUploadPic,
      onViewImagePress,
      onParseImagePress,
      onConfirmDeletion,
    } = props;
    const [selectedMediaFile, setSelectedMediaFile] =
      useState<CollectMediaItem | null>(null);

    const uploadRef = useRef<BottomSheetModal>(null);
    const filesRef = useRef<BottomSheetModal>(null);
    const deleteFileRef = useRef<BottomSheetModal>(null);
    const viewImageRef = useRef<BottomSheetModal>(null);

    useImperativeHandle(ref, () => ({
      uploadFilesModal: () => uploadRef.current?.present(),
      closeUploadModal: () => uploadRef.current?.close(),
      filesThreeDotModal: () => filesRef.current?.present(),
      closeThreeDotModal: () => filesRef.current?.dismiss(),
      deleteActionModal: () => deleteFileRef.current?.present(),
      closeDeleteActionModal: () => deleteFileRef.current?.dismiss(),
      viewImageModal: (item: CollectMediaItem) => {
        setSelectedMediaFile(item);
        viewImageRef.current?.present();
      },
    }));

    return (
      <>
        <CollectPaymentModal
          ref={uploadRef}
          onClose={() => uploadRef.current?.close()}
          onUploadPic={handleUploadPic}
        />
        <PaymentFileAction
          ref={filesRef}
          onClose={() => filesRef.current?.close()}
          onViewImagePress={onViewImagePress}
          onParseImagePress={onParseImagePress}
          onDeleteImagePress={() => {
            filesRef.current?.dismiss();
            deleteFileRef.current?.present();
          }}
        />
        <DeleteFileAction
          ref={deleteFileRef}
          onCancel={() => deleteFileRef.current?.close()}
          onConfirm={onConfirmDeletion}
        />
        <ViewImageModal
          ref={viewImageRef}
          onClose={() => viewImageRef.current?.close()}
          item={selectedMediaFile}
        />
      </>
    );
  }
);

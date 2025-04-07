import { Ref, forwardRef, useImperativeHandle, useRef } from 'react';
import { CollectMediaItem, CollectPaymentModalRef } from '../../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CollectPaymentModal } from './collect-payment-modal';
import { PaymentFileAction } from './payment-file-action-modal';
import { DeleteFileAction } from './delete-action-modal';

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
    const uploadRef = useRef<BottomSheetModal>(null);
    const filesRef = useRef<BottomSheetModal>(null);
    const deleteFileRef = useRef<BottomSheetModal>(null);

    useImperativeHandle(ref, () => ({
      uploadFilesModal: () => uploadRef.current?.present(),
      closeUploadModal: () => uploadRef.current?.close(),
      filesThreeDotModal: () => filesRef.current?.present(),
      deleteActionModal: () => deleteFileRef.current?.present(),
      closeDeleteActionModal: () => deleteFileRef.current?.dismiss(),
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
      </>
    );
  }
);

import { Ref, forwardRef, useImperativeHandle, useRef } from 'react';
import { CollectMediaItem, CollectPaymentModalRef } from '../../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CollectPaymentModal } from './collect-payment-modal';
import { PaymentFileAction } from './payment-file-action-modal';

interface CollectPaymentModalGroupProps {
  handleUploadPic: (media: CollectMediaItem[]) => void;
}

export const CollectPaymentModalGroup = forwardRef(
  (props: CollectPaymentModalGroupProps, ref: Ref<CollectPaymentModalRef>) => {
    const { handleUploadPic } = props;
    const uploadRef = useRef<BottomSheetModal>(null);
    const filesRef = useRef<BottomSheetModal>(null);

    useImperativeHandle(ref, () => ({
      uploadFilesModal: () => uploadRef.current?.present(),
      closeUploadModal: () => uploadRef.current?.close(),
      filesThreeDotModal: () => filesRef.current?.present(),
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
        onClose={()=>filesRef.current?.close()}        
        />
      </>
    );
  }
);

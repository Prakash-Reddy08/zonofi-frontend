import { Ref, forwardRef, useImperativeHandle, useRef } from 'react';
import { CollectPaymentModalRef } from '../../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CollectPaymentModal } from '../../chat-stack';
import { PaymentModeModal } from './payment-mode-modal';

interface CollectPaymentModalGroupProps {
  handleUploadPic: (media: { path: string; mime: string }) => void;
}

export const CollectPaymentModalGroup = forwardRef(
  (props: CollectPaymentModalGroupProps, ref: Ref<CollectPaymentModalRef>) => {
    const { handleUploadPic } = props;
    const reuploadRef = useRef<BottomSheetModal>(null);
    const paymentModalRef = useRef<BottomSheetModal>(null);

    useImperativeHandle(ref, () => ({
      onReUploadModal: () => reuploadRef.current?.present(),
      closeReUploadModal: () => reuploadRef.current?.close(),
      onPaymentModeModal: () => paymentModalRef.current?.present(),
    }));

    return (
      <>
        <CollectPaymentModal
          ref={reuploadRef}
          onClose={() => reuploadRef.current?.close()}
          onUploadPic={handleUploadPic}
        />
        <PaymentModeModal
          ref={paymentModalRef}
          onClose={() => paymentModalRef.current?.close}
        />
      </>
    );
  }
);

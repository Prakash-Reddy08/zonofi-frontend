import { Ref, forwardRef, useImperativeHandle, useRef, useState } from 'react';
import {
  CollectMediaItem,
  CollectPaymentModalRef,
  InviteUserType,
} from '../../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CollectPaymentModal } from './collect-payment-modals/collect-payment-modal';
import { PaymentFileAction } from './collect-payment-modals/payment-file-action-modal';
import { DeleteFileAction } from './collect-payment-modals/delete-action-modal';
import { ViewImageModal } from './collect-payment-modals/view-image-modal';
import { SuccessModal } from '../../modals';
import { ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { Strings } from '../../locales';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { PendingInvoicesModal } from './pending-invoice-modal';

interface CollectPaymentModalGroupProps {
  handleUploadPic?: (media: CollectMediaItem[]) => void;
  onViewImagePress?: () => void;
  onParseImagePress?: () => void;
  onConfirmDeletion?: () => void;
  handleContinueInvoicePress?: () => void;
  showParseAction?: boolean;
  showDeleteAction?: boolean;
  customer_Id?: string;
}

export const CollectPaymentModalGroup = forwardRef(
  (props: CollectPaymentModalGroupProps, ref: Ref<CollectPaymentModalRef>) => {
    const {
      handleUploadPic,
      onViewImagePress,
      onParseImagePress,
      onConfirmDeletion,
      handleContinueInvoicePress,
      showParseAction = true,
      showDeleteAction = true,
      customer_Id = '',
    } = props;
    const loggedInUserType = useGetLoggedInUserType();
    const [selectedMediaFile, setSelectedMediaFile] =
      useState<CollectMediaItem | null>(null);
    const [type, setType] = useState<string>('');
    const navigation = useNavigation();
    const uploadRef = useRef<BottomSheetModal>(null);
    const filesRef = useRef<BottomSheetModal>(null);
    const deleteFileRef = useRef<BottomSheetModal>(null);
    const viewImageRef = useRef<BottomSheetModal>(null);
    const successModalRef = useRef<BottomSheetModal>(null);
    const pendingInvoiceModal = useRef<BottomSheetModal>(null);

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
      viewPendingInvoicesModal: () => pendingInvoiceModal?.current?.present(),
      closePendingInvoicesModal: () => pendingInvoiceModal.current?.dismiss(),
      viewSuccessModal: (type) => {
        setType(String(type));
        successModalRef.current?.present();
      },
    }));

    return (
      <>
        <CollectPaymentModal
          ref={uploadRef}
          onClose={() => uploadRef.current?.close()}
          onUploadPic={(media) => handleUploadPic?.(media)}
        />
        <PaymentFileAction
          ref={filesRef}
          onClose={() => filesRef.current?.close()}
          onViewImagePress={() => onViewImagePress?.()}
          onParseImagePress={() => onParseImagePress?.()}
          onDeleteImagePress={() => {
            filesRef.current?.dismiss();
            deleteFileRef.current?.present();
          }}
          showParseAction={showParseAction}
          showDeleteAction={showDeleteAction}
        />
        <DeleteFileAction
          ref={deleteFileRef}
          onCancel={() => deleteFileRef.current?.close()}
          onConfirm={() => onConfirmDeletion?.()}
        />
        <ViewImageModal
          ref={viewImageRef}
          onClose={() => viewImageRef.current?.close()}
          item={selectedMediaFile}
        />
        <PendingInvoicesModal
          ref={pendingInvoiceModal}
          onClose={() => pendingInvoiceModal.current?.close()}
          handleContinuePress={() => handleContinueInvoicePress?.()}
          customerId={customer_Id}
        />
        <SuccessModal
          ref={successModalRef}
          primaryText={Strings.PAYMENT_ACCEPTED}
          secondaryText={Strings.SUCCESSFULLY_ACCEPTED_PAYMENT}
          primaryBtn={{
            text:
              type === 'daybook'
                ? Strings.GO_TO_PAYMENT_LIST
                : Strings.GO_TO_THREAD,
            onPress: () => {
              successModalRef.current?.dismiss();
              if (type === 'daybook') {
                //@ts-ignore
                navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
                  screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
                  params: {
                    id: 2,
                  },
                });
              } else {
                //@ts-ignore
                navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
                  screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
                });
              }
            },
          }}
          secondaryBtn={
            loggedInUserType !== InviteUserType.SALES_LOWER
              ? {
                  text: Strings.VIEW_PAYMENTS,
                  onPress: () => {
                    successModalRef.current?.dismiss();
                    // @ts-ignore
                    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
                      screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
                      params: {
                        id: 2,
                      },
                    });
                  },
                }
              : undefined
          }
        />
      </>
    );
  },
);

import { Ref, forwardRef } from 'react';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { usePubNub } from 'pubnub-react';
import {
  closeChatActionDrawer,
  dispatch,
  ErrorVariants,
  getActiveVisitCustomer,
  PaymentActionMessage,
  showToast,
  updateSelectedMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  InvoiceMessage,
  MessageActionType,
  MessageEnvelope,
  PaymentMessage,
} from '@zonofi/common';
import {
  deleteMessage,
  useGetCurrentChannelData,
  usePublishMessage,
} from '@zonofi/chats-common';
import { useGetMediaActions } from '@zonofi/chats-native';
import {
  CheckoutModalType,
  ConversationModalRef,
  UploadActionType,
} from '../../types';
import { ZONOAPPROUTES } from '../../constants';
import { Toast, UploadMediaModal, WarningModal } from '../../common';
import { ForwardMessageBottomModal } from '../forward-message';
import { CreateIssueModal } from './create-issue-modal';
import { ImageZoomModal } from './image-zoom-modal';
import { CreateOrderModal } from '../../seller-action-stack';
import { InvoiceDownloadModal } from '../../quick-links-stack';
import { useCheckLocation } from '../../hooks';
import { TripCheckoutModal } from '../../sales-stack';
import { Strings } from '../../locales';
import { useNavigation } from '@react-navigation/native';
import { isUndefined } from 'lodash';
import { ModifyTagModal } from './modify-tag-modal';
import { ContactViewAllModal } from './contact-view-all-modal';
import { CustomerSelectionModal } from './customer-selection-modal';

interface ConversationModalGroupProps {
  envelope: MessageEnvelope;
  action: MessageActionType | null | undefined;
  onIssueThreadCreateSuccess: (id: string) => void;
}

export const ConversationModalGroup = forwardRef(
  (props: ConversationModalGroupProps, ref: Ref<ConversationModalRef>) => {
    const { envelope, action, onIssueThreadCreateSuccess } = props;
    const navigation = useNavigation();
    const { timetoken, message } = envelope || {};
    const { _id: messageId, data } = message || {};
    const pubnub = usePubNub();
    const { publishBotMessage } = usePublishMessage();

    const warningRef = React.useRef<BottomSheetModal>(null);
    const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
    const createOrderModalRef = React.useRef<BottomSheetModal>(null);
    const createIssueModalRef = React.useRef<BottomSheetModal>(null);
    const uploadActionModalRef = React.useRef<BottomSheetModal>(null);
    const invoiceDownloadModalRef = React.useRef<BottomSheetModal>(null);
    const checkoutModalRef = React.useRef<BottomSheetModal>(null);
    const modifyTagsModalRef = React.useRef<BottomSheetModal>(null);
    const viewContactModalRef = React.useRef<BottomSheetModal>(null);
    const customerSelectionModalRef = React.useRef<BottomSheetModal>(null);

    const [checkoutOnBack, setCheckoutOnBack] = React.useState(false);
    const [isOpenImageModal, setIsOpenImageModal] = React.useState(false);
    const [selectedImage, setSelectedImage] = React.useState('');
    const [uploadActionType, setUploadActionType] =
      React.useState<UploadActionType>(UploadActionType.INVOICE);
    const [directCheckIn, setDirectCheckIn] = React.useState(false);

    const onCloseModal = () => {
      dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
    };
    const { channelId, sellerWorkspaceId, customerId } =
      useGetCurrentChannelData();

    const activeVisitCustomer = useAppSelector(getActiveVisitCustomer);
    const isCustomerCheckedIn =
      !isUndefined(activeVisitCustomer) &&
      activeVisitCustomer?.id === customerId;

    const { checkLocationPermission } = useCheckLocation({
      onSuccess: () => {
        // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.SALES_STACK, {
          screen: ZONOAPPROUTES.CHECKIN_SCREEN,
          params: {
            isOpenChatAction: !directCheckIn,
          },
        });
      },
    });
    const onCheckInOrOut = React.useCallback(
      (onBackPress?: boolean, direct?: boolean) => {
        if (!isCustomerCheckedIn) {
          checkLocationPermission();
          setDirectCheckIn(direct || false);
        } else {
          checkoutModalRef.current?.present();
          setCheckoutOnBack(onBackPress || false);
        }
      },
      [checkLocationPermission, isCustomerCheckedIn]
    );

    const onUploadNavigate = (file: {
      uri: string;
      type: string;
      size: number;
      name: string;
    }) => {
      uploadActionModalRef.current?.dismiss();
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen:
          uploadActionType === UploadActionType.INVOICE
            ? ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN
            : ZONOAPPROUTES.UPLOAD_DISPATCH_SCREEN,
        params: {
          customerId: customerId,
          file: {
            uri: file?.uri,
            type: file?.type,
            name: file?.name,
            size: file?.size,
          },
        },
      });
    };

    const { onCameraOpen, onGalleryOpen, onDocumentOpen } = useGetMediaActions({
      onUploadPic: (media) =>
        onUploadNavigate({
          uri: media?.path,
          type: media?.mime,
          size: media?.size,
          name: String(media?.filename),
        }),
      onUploadDoc: (doc) => {
        onUploadNavigate({
          uri: doc?.[0]?.uri,
          type: String(doc?.[0]?.type),
          size: Number(doc[0]?.size),
          name: String(doc[0]?.name),
        });
      },
      onClose: () => uploadActionModalRef.current?.dismiss(),
    });

    const onDeleteSuccess = () => {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.MESSAGE_DELETED_SUCCESS,
          responseStatus: '',
          type: ErrorVariants.SUCCESS,
        })
      );
      onCloseModal();
    };

    const onDeleteError = () => {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.FAILED_TO_DELETE_MESSAGE,
          responseStatus: '',
          type: ErrorVariants.DANGER,
        })
      );
      warningRef.current?.close();
      onCloseModal();
    };

    const onDeleteMessage = () => {
      deleteMessage(pubnub, envelope, onDeleteSuccess, onDeleteError);
    };

    const onPaymentAction = async (
      type: 'confirm' | 'reject',
      text: string
    ) => {
      const botMsgData: PaymentActionMessage = {
        type,
        intent: 'payment',
        conversation: { id: customerId || '' },
        channelId: channelId,
        inviteId: customerId || '',
        workspaceId: sellerWorkspaceId,
        text,
        paymentId: (data as PaymentMessage).paymentTransactionId || '',
      };
      const onSuccess = () => {
        pubnub.addMessageAction(
          {
            channel: channelId,
            messageTimetoken: timetoken as string,
            action: {
              type: `${type}Payment`,
              value: messageId,
            },
          },
          function (status, response) {
            console.log(status, response);
          }
        );
      };
      await publishBotMessage(sellerWorkspaceId, botMsgData, onSuccess);
      onCloseModal();
    };

    React.useImperativeHandle(ref, () => ({
      openWarningModal: () => warningRef.current?.present(),
      onForwardMessage: () => bottomSheetModalRef.current?.present(),
      onCreateOrder: () => createOrderModalRef.current?.present(),
      onCreateIssue: () => createIssueModalRef.current?.present(),
      onUploadAction: (type: UploadActionType) => {
        setUploadActionType(type);
        uploadActionModalRef.current?.present();
      },
      onDownloadInvoice: () => invoiceDownloadModalRef?.current?.present(),
      onZoomImage: (url: string) => {
        setSelectedImage(url);
        setIsOpenImageModal(true);
      },
      onCheckInOrOut: onCheckInOrOut,
      onModifyTags: () => modifyTagsModalRef.current?.present(),
      onViewContact: () => viewContactModalRef.current?.present(),
      onCustomerSelection: () => customerSelectionModalRef.current?.present(),
    }));

    const MODAL_CONTENT: Partial<
      Record<
        MessageActionType,
        {
          heading: string;
          content: string;
          buttonText: string;
          onPress: () => void;
        }
      >
    > = {
      delete: {
        heading: Strings.WARNING,
        content: Strings.DELETE_MESSAGE_PROMPT,
        buttonText: Strings.YES,
        onPress: onDeleteMessage,
      },
      reject_payment: {
        heading: Strings.REJECT_PAYMENT,
        content: Strings.REJECT_PAYMENT_CONFIRM,
        buttonText: Strings.REJECT_PAYMENT,
        onPress: () => onPaymentAction('reject', Strings.REJECT_PAYMENT),
      },
    };

    const onTripCheckoutSuccess = () => {
      checkoutModalRef.current?.dismiss();
      if (checkoutOnBack)
        // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
          screen: ZONOAPPROUTES.THREAD_SCREEN,
        });
    };

    return (
      <React.Fragment>
        {action && (
          <WarningModal
            ref={warningRef}
            content={MODAL_CONTENT[action]?.content || ''}
            cancelButtonOnPress={() => {
              warningRef.current?.close();
              onCloseModal();
            }}
            primaryButtonOnPress={() => {
              MODAL_CONTENT[action]?.onPress();
              warningRef.current?.close();
            }}
            primaryButtonText={MODAL_CONTENT[action]?.buttonText || ''}
          />
        )}
        <ForwardMessageBottomModal
          ref={bottomSheetModalRef}
          closeModal={() => {
            bottomSheetModalRef.current?.close();
            onCloseModal();
          }}
          envelope={envelope}
        />
        <CustomerSelectionModal
          ref={customerSelectionModalRef}
          handleClose={() => customerSelectionModalRef.current?.dismiss()}
        />
        <CreateIssueModal
          ref={createIssueModalRef}
          envelope={envelope}
          closeModal={() => {
            createIssueModalRef.current?.close();
            onCloseModal();
          }}
          onSuccess={onIssueThreadCreateSuccess}
        />
        <ImageZoomModal
          isOpen={isOpenImageModal}
          onClose={() => setIsOpenImageModal(false)}
          url={selectedImage}
        />
        <CreateOrderModal
          ref={createOrderModalRef}
          onClose={() => {
            dispatch(closeChatActionDrawer());
            createOrderModalRef.current?.close();
          }}
        />
        <UploadMediaModal
          ref={uploadActionModalRef}
          onDocumentOpen={onDocumentOpen}
          onCameraOpen={onCameraOpen}
          onGalleryOpen={onGalleryOpen}
          tittleText={Strings.UPLOAD_X.replace('X', uploadActionType)}
        />
        <InvoiceDownloadModal
          ref={invoiceDownloadModalRef}
          onClose={() => {
            invoiceDownloadModalRef?.current?.close();
            onCloseModal();
          }}
          invoices={[
            {
              invoiceId: (data as InvoiceMessage)?.invoiceId || data?.id,
              docNumber:
                (data as InvoiceMessage)?.invoiceNumber ||
                data?.docNumber ||
                'Invoice',
            },
          ]}
        />
        <TripCheckoutModal
          ref={checkoutModalRef}
          onSuccess={onTripCheckoutSuccess}
          type={CheckoutModalType.NORMAL}
        />
        <ModifyTagModal
          ref={modifyTagsModalRef}
          onClose={() => {
            modifyTagsModalRef?.current?.dismiss();
            onCloseModal();
          }}
          envelope={envelope}
        />
        <ContactViewAllModal
          ref={viewContactModalRef}
          envelope={envelope}
          onClose={() => viewContactModalRef?.current?.dismiss()}
        />
        <Toast />
      </React.Fragment>
    );
  }
);

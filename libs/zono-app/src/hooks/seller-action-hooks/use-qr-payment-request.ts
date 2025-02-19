import { useState, useEffect, useRef } from 'react';
import {
  ErrorVariants,
  Invoice,
  SignedUrlResponse,
  TrackEventType,
  dispatch,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  showToast,
  store,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyDeleteDocumentQuery,
  useLazyGetSignedUrlListQuery,
  useQrCodeWorkspaceDocumentsMutation,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { AnimatedTextInputRef, InviteUserType } from '../../types';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import Animated, { useAnimatedRef } from 'react-native-reanimated';
import { isEmpty, isUndefined } from 'lodash';
import { ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { usePublishMessage } from '@zonofi/chats-common';
import { cleanCurrencyString } from '../../helpers';
import moment from 'moment';
import { valueRequired } from '@zonofi/common';
import { Strings } from '../../locales';
interface SentPaymentRequestPayload {
  amount: number;
  inviteId: string;
  invoiceId: string;
  docNumber: string;
  invoiceDate: string;
}

interface SortedPaymentRequestPayload {
  amount?: number;
  inviteId?: string;
  invoice?: {
    id: string;
    docNumber: string;
    invoiceAmount: number;
    invoiceDate: string;
    inviteId: string;
  }[];
}

export const usePaymentRequest = (allItems?: Invoice[], screen?: string) => {
  // State
  const [QRcodeData, setQRcodeData] = useState([]);
  const [invoiceErrorMessage, setInvoiceErrorMessage] = React.useState('');
  const [invoiceState, setInvoiceState] = useState<string | undefined>('');
  const [noteState, setNoteState] = useState<string>('');
  const [loader, setLoader] = useState(false);
  const [qrSelectedItem, setQrSelectedItem] = useState(null);

  // Selectors
  const channel = getCurrentChannel(store.getState());
  const { id: channelId, customerId, sellerWorkspaceId } = channel ?? {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const user = getUserData(store.getState());
  const { firstName: userName, inviteId } = user || {};

  // API Hooks
  const [fetchPaymentQRList, fetchPaymentQRListResponse] =
    useLazyGetSignedUrlListQuery();
  const [deleteQrFile, deleteQrFileResponse] = useLazyDeleteDocumentQuery();
  const [uploadDocument, uploadDocumentResponse] =
    useQrCodeWorkspaceDocumentsMutation();
  const [trackEventAPI] = useTrackEventMutation();
  const { publishBotMessage } = usePublishMessage();
  const loggedInUserType = useGetLoggedInUserType();

  // Refs
  const invoiceAmountRef = React.useRef<AnimatedTextInputRef>(null);
  const noteRef = React.useRef<AnimatedTextInputRef>(null);
  const QRManageModalRef = useRef<BottomSheetModal>(null);
  const scrollViewRef = useAnimatedRef<Animated.ScrollView>();

  const navigation = useNavigation();

  useEffect(() => {
    if (!isEmpty(allItems)) {
      const totalInvoiceAmount = allItems?.reduce((total, item) => {
        return total + item.invoiceAmount;
      }, 0);
      setInvoiceState(totalInvoiceAmount?.toString());
    }
  }, [allItems]);

  useEffect(() => {
    fetchPaymentQRListApi();
  }, []);

  useEffect(() => {
    if (
      !fetchPaymentQRListResponse.isFetching &&
      fetchPaymentQRListResponse.isSuccess &&
      fetchPaymentQRListResponse.data
    ) {
      let isDefaultSelected = false;
      const sortedData = [...fetchPaymentQRListResponse.data].sort((a, b) => {
        return b.defaultQr === 'true' ? 1 : -1;
      });

      const dataWithSelected = sortedData.map((item, index) => {
        if (item.defaultQr === 'true') {
          isDefaultSelected = true;
          return {
            ...item,
            selected: true,
            id: index + 1,
          };
        }
        return {
          ...item,
          selected: false,
          id: index + 1,
        };
      });

      if (!isDefaultSelected && dataWithSelected.length > 0) {
        dataWithSelected[0] = {
          ...dataWithSelected[0],
          selected: true,
        };
      }

      setQRcodeData(dataWithSelected);
    }
  }, [fetchPaymentQRListResponse]);

  useEffect(() => {
    if (
      deleteQrFileResponse.isSuccess &&
      !isUndefined(deleteQrFileResponse.data)
    ) {
      fetchPaymentQRListApi();
      QRManageModalRef.current?.close();
    }
    if (
      uploadDocumentResponse.isSuccess &&
      !isUndefined(uploadDocumentResponse.data)
    ) {
      fetchPaymentQRListApi();
      QRManageModalRef.current?.close();
    }
  }, [deleteQrFileResponse, uploadDocumentResponse]);

  useEffect(() => {
    if (fetchPaymentQRListResponse.isSuccess) {
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({ x: 0, animated: true });
      }
    }
  }, [fetchPaymentQRListResponse]);

  // Validation rules
  const validationRules = [valueRequired];

  const onChangeText = (text: React.SetStateAction<string>) => {
    setInvoiceState(String(text));
    text && setInvoiceErrorMessage('');
  };

  const fetchPaymentQRListApi = () => {
    fetchPaymentQRList({
      id: 'payment',
      destination: 'workspaces',
      path: `workspaces/${workspaceId}`,
      customerId: customerId,
    });
  };

  const onManagePress = async (item: any) => {
    setQrSelectedItem(item);
    QRManageModalRef.current?.present();
  };

  const onQrRemovePress = () => {
    deleteQrFile({
      workspaceId,
      documentType: 'payment/qr_code',
      entityId: qrSelectedItem?.filename.substring(
        0,
        qrSelectedItem?.filename.lastIndexOf('.')
      ),
    });
  };

  const onEditQrPress = () => {
    QRManageModalRef.current?.close();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.PAYMENT_ADD_QR_SCREEN, {
      data: qrSelectedItem,
    });
  };

  const onDefaultPress = () => {
    uploadDocument({
      workspaceId: workspaceId,
      documentType: 'payment',
      entityId: qrSelectedItem?.filename.substring(
        0,
        qrSelectedItem?.filename.lastIndexOf('.')
      ),
      mimeType: `image/${qrSelectedItem?.type}`,
      subType: 'qr_code',
      userName: userName,
      defaultQr: 'true',
      ...(loggedInUserType !== InviteUserType.PRINCIPAL
        ? { teamMemberId: inviteId }
        : {}),
    });
  };

  const onSuccess = () => {
    trackEventAPI({ eventType: TrackEventType.SEND_PAYMENT_REQUEST });
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
  };

  const onError = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: Strings.SOMETHING_WENT_WRONG,
        responseStatus: 'Warning',
        type: ErrorVariants.WARNING,
      })
    );
    setLoader(false);
  };

  const handleSelect = (selectedItem: SignedUrlResponse) => {
    const updatedQRcodeData = QRcodeData.map((item, idx) => ({
      ...item,
      selected: item?.id === selectedItem.id,
    }));
    setQRcodeData(updatedQRcodeData);
  };

  const onSendPaymentRequest = () => {
    setLoader(true);
    const qrCode = QRcodeData.filter((item) => item?.selected);

    let sentPaymentRequestPayload: SentPaymentRequestPayload[];
    let sortedPaymentRequestPayload: SortedPaymentRequestPayload[];

    if (screen === 'invoiceview') {
      sentPaymentRequestPayload = allItems?.map((item) => ({
        amount: item.invoiceAmount,
        inviteId: item.inviteId,
        invoiceId: item.id,
        docNumber: item.docNumber,
        invoiceDate: item.invoiceDate,
      }));

      sortedPaymentRequestPayload = sentPaymentRequestPayload
        .sort((a, b) => {
          const dateA = moment(a.invoiceDate);
          const dateB = moment(b.invoiceDate);
          //@ts-ignore
          return dateB - dateA;
        })
        .map((item) => ({
          ...item,
          invoiceDate: moment(item.invoiceDate).format('Do MMM YYYY'),
        }));
    }

    if (screen === 'paymentview') {
      sortedPaymentRequestPayload = {
        //@ts-ignore
        amount: cleanCurrencyString(invoiceState),
        inviteId: customerId,
      };
    }

    if (screen === 'invoiceview' && allItems?.length !== 0) {
      //@ts-ignore
      sortedPaymentRequestPayload.invoice = allItems.map(
        ({ id, docNumber, invoiceAmount, invoiceDate, inviteId }) => ({
          id,
          docNumber,
          invoiceAmount,
          invoiceDate,
          inviteId,
        })
      );
    }

    const body = {
      type: 'PaymentRequest',
      intent: 'PaymentRequest',
      conversation: { id: customerId },
      channelId: channelId,
      inviteId: customerId,
      workspaceId: workspaceId,
      text: 'Payment Request',
      sendPaymentRequest: sortedPaymentRequestPayload,
      fileUrl: qrCode[0]?.file,
      amount: cleanCurrencyString(invoiceState),
      note: noteState,
    };

    if (!channel?.isLockedCustomer) {
      publishBotMessage(
        workspaceId || (sellerWorkspaceId as string),
        body,
        onSuccess,
        onError
      );
    } else {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${channel?.channelName ?? 'customer'} is Locked`,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  };

  return {
    QRcodeData,
    invoiceState,
    noteState,
    setNoteState,
    loader,
    handleSelect,
    onQrRemovePress,
    onDefaultPress,
    onChangeText,
    invoiceAmountRef,
    validationRules,
    invoiceErrorMessage,
    noteRef,
    scrollViewRef,
    onManagePress,
    fetchPaymentQRListResponse,
    onSendPaymentRequest,
    QRManageModalRef,
    onEditQrPress,
    deleteQrFileResponse,
    uploadDocumentResponse,
  };
};

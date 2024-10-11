import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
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
  useTrackEventMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { PaymentDetailSection } from './payment-detail-section';
import { isEmpty, isUndefined } from 'lodash';
import { QRCodeList } from './qr-code-list';
import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  ErrorVariants,
  GradientButton,
  InputKeyboardType,
  InviteUserType,
  QRManageSelectionModal,
  Strings,
  ZONOAPPROUTES,
  cleanCurrencyString,
  colors,
  formatToIndianCurrency,
  globalStyles,
  valueRequired,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import moment from 'moment';
import { Text } from '../../common';
import { usePublishMessage } from '@zonofi/chats-common';
import Animated, { useAnimatedRef } from 'react-native-reanimated';

interface PaymentRequestViewProps {
  navigation: any;
  onAddNewQRPress?: () => void;
  allItems?: Invoice[];
  screen?: string;
}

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

export const PaymentRequestView: React.FC<PaymentRequestViewProps> = ({
  navigation,
  onAddNewQRPress,
  allItems,
  screen,
}) => {
  // Selectors
  const channel = getCurrentChannel(store.getState());
  const { id: channelId, customerId, sellerWorkspaceId } = channel ?? {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const user = getUserData(store.getState());
  const { firstName: userName, cfaIDs } = user || {};

  // Refs
  const invoiceAmountRef = React.useRef<AnimatedTextInputRef>(null);
  const noteRef = React.useRef<AnimatedTextInputRef>(null);
  const QRManageModalRef = useRef<BottomSheetModal>(null);
  const scrollViewRef = useAnimatedRef<Animated.ScrollView>();

  // State
  const [QRcodeData, setQRcodeData] = useState([]);
  const [invoiceErrorMessage, setInvoiceErrorMessage] = React.useState('');
  const [invoiceState, setInvoiceState] = useState<string>('');
  const [noteState, setNoteState] = useState<string>('');
  const [loader, setLoader] = useState(false);
  const [qrSelectedItem, setQrSelectedItem] = useState(null);

  // Validation rules
  const validationRules = [valueRequired];

  // API Hooks
  const [fetchPaymentQRList, fetchPaymentQRListResponse] =
    useLazyGetSignedUrlListQuery();
  const [deleteQrFile, deleteQrFileResponse] = useLazyDeleteDocumentQuery();
  const [uploadDocument, uploadDocumentResponse] =
    useUploadWorkspaceDocumentsMutation();
  const [trackEventAPI] = useTrackEventMutation();
  const { publishBotMessage } = usePublishMessage();
  const loggedInUserType = useGetLoggedInUserType();

  useEffect(() => {
    if (!isEmpty(allItems)) {
      const totalInvoiceAmount = allItems.reduce((total, item) => {
        return total + item.invoiceAmount;
      }, 0);
      setInvoiceState(totalInvoiceAmount.toString());
    }
  }, [allItems]);

  useEffect(() => {
    fetchPaymentQRListApi();
  }, []);

  useEffect(() => {
    if (
      !fetchPaymentQRListResponse.isFetching &&
      fetchPaymentQRListResponse.isSuccess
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
  }, [
    fetchPaymentQRListResponse.isSuccess,
    fetchPaymentQRListResponse.isFetching,
  ]);

  useEffect(() => {
    if (
      deleteQrFileResponse.isSuccess &&
      !isUndefined(deleteQrFileResponse.data)
    ) {
      fetchPaymentQRListApi();
      QRManageModalRef.current.close();
    }
    if (
      uploadDocumentResponse.isSuccess &&
      !isUndefined(uploadDocumentResponse.data)
    ) {
      fetchPaymentQRListApi();
      QRManageModalRef.current.close();
    }
  }, [deleteQrFileResponse, uploadDocumentResponse]);

  const fetchPaymentQRListApi = () => {
    fetchPaymentQRList({
      id: 'payment',
      destination: 'workspaces',
      path: `workspaces/${workspaceId}`,
      customerId: customerId,
    });
  };

  useEffect(() => {
    if (fetchPaymentQRListResponse.isSuccess) {
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({ x: 0, animated: true });
      }
    }
  }, [fetchPaymentQRListResponse]);

  const onSendPaymentRequest = () => {
    setLoader(true);
    const qrCode = QRcodeData.filter((item) => item.selected);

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

    if (screen === 'invoiceview' && allItems.length !== 0) {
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

    publishBotMessage(
      workspaceId || sellerWorkspaceId,
      body,
      onSuccess,
      onError
    );
  };

  const onManagePress = async (item: any) => {
    setQrSelectedItem(item);
    QRManageModalRef.current.present();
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
    QRManageModalRef.current.close();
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
      ...(loggedInUserType === InviteUserType.CFA_LOWER
        ? { cfaId: cfaIDs?.[0] }
        : {}),
    });
  };
  
  const onSuccess = () => {
    trackEventAPI({ eventType: TrackEventType.SEND_PAYMENT_REQUEST });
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
      selected: item.id === selectedItem.id,
    }));
    setQRcodeData(updatedQRcodeData);
  };

  return (
    <View style={[globalStyles.flex1]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[globalStyles.pT16, globalStyles.pB80]}
      >
        <View style={[globalStyles.pH12]}>
          <PaymentDetailSection
            title={Strings.PAYMENT_DETAILS}
            subtitle={Strings.PAYMENT_DETAILS_SUB_TEXT}
          />

          <View
            style={[
              globalStyles.p16,
              globalStyles.borderRd12,
              globalStyles.mB28,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <AnimatedTextInput
              ref={invoiceAmountRef}
              value={formatToIndianCurrency(invoiceState)}
              label={` ${Strings.INVOICE_PAYMENT_AMOUNT} `}
              onChangeText={(text) => {
                setInvoiceState(text);
                text && setInvoiceErrorMessage('');
              }}
              prefix={Strings.RUPEE_SIGN}
              maxLength={16}
              containerStyle={[
                globalStyles.width100,
                globalStyles.mB30,
                globalStyles.alignSelfCenter,
                globalStyles.height50,
              ]}
              textInputheight={50}
              validationRules={validationRules}
              prefixTextStyle={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].textPrimary },
              ]}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].textSecondary}
              labeltextColor={colors['lightTheme'].textSecondary}
              textFontStyle={globalStyles.ttHovesMedium16}
              checkFocus={false}
              keyboardType={InputKeyboardType.NUMBER}
            />
            {invoiceErrorMessage && (
              <Text
                style={[
                  { color: colors['lightTheme'].danger },
                  globalStyles.ttHovesMedium14,
                ]}
              >
                {invoiceErrorMessage}
              </Text>
            )}

            <AnimatedTextInput
              ref={noteRef}
              value={noteState}
              label={` ${Strings.NOTE} `}
              onChangeText={(text) => {
                setNoteState(text);
              }}
              containerStyle={[
                globalStyles.width100,
                globalStyles.mB4,
                globalStyles.alignSelfCenter,
                globalStyles.height140,
              ]}
              textInputheight={140}
              multiline={true}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].textSecondary}
              labeltextColor={colors['lightTheme'].textSecondary}
              textFontStyle={globalStyles.ttHovesMedium16}
            />
          </View>

          <PaymentDetailSection
            title={Strings.PAYMENT_REQUEST_ON}
            subtitle={Strings.PAYMENT_REQUEST_ON_SUB_TEXT}
          />
        </View>

        <QRCodeList
          scrollViewRef={scrollViewRef}
          QRcodeData={QRcodeData}
          handleSelect={handleSelect}
          onAddNewQRPress={onAddNewQRPress}
          onManagePress={onManagePress}
          screen={screen}
          isloading={
            fetchPaymentQRListResponse.isLoading ||
            fetchPaymentQRListResponse.isFetching
          }
        />
      </ScrollView>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft10,
          globalStyles.posRight10,
        ]}
      >
        <GradientButton
          onPress={onSendPaymentRequest}
          text={Strings.SEND_PAYMENT_REQUEST}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(invoiceState)}
          isLoading={loader}
        />
      </View>
      <QRManageSelectionModal
        ref={QRManageModalRef}
        onClosePress={() => {
          QRManageModalRef.current.close();
        }}
        onRemovePress={onQrRemovePress}
        onEditPress={onEditQrPress}
        onDefaultPress={onDefaultPress}
        removeLoader={deleteQrFileResponse.isLoading}
        defaultLoader={uploadDocumentResponse.isLoading}
      />
    </View>
  );
};

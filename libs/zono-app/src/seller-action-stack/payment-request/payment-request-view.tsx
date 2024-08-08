import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import {
  Invoice,
  TrackEventType,
  dispatch,
  getCurrentChannel,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyDeleteDocumentQuery,
  useLazyGetSignedUrlListQuery,
  usePublishToBotMutation,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { PaymentDetailSection } from './payment-detail-section';
import { isEmpty } from 'lodash';
import { QRCodeList } from './qr-code-list';
import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  ErrorVariants,
  GradientButton,
  InputKeyboardType,
  QRManageSelectionModal,
  Strings,
  ZONOAPPROUTES,
  cleanCurrencyString,
  colors,
  formatToIndianCurrency,
  globalStyles,
  useFetchChannelDetails,
  valueRequired,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { RemoveFromS3 } from '@zonofi/common';
import moment from 'moment';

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
  const channel = useAppSelector(getCurrentChannel);
  const invoiceAmountRef = React.useRef<AnimatedTextInputRef>(null);
  const noteRef = React.useRef<AnimatedTextInputRef>(null);
  const QRManageModalRef = useRef<BottomSheetModal>(null);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchPaymentQRList, fetchPaymentQRListResponse] =
    useLazyGetSignedUrlListQuery();
  const [QRcodeData, setQRcodeData] = useState([]);
  const validationRules = [valueRequired];

  const [invoiceErrorMessage, setInvoiceErrorMessage] = React.useState('');
  const [invoiceState, setInvoiceState] = useState<string>('');
  const [noteState, setNoteState] = useState<string>('');
  const [loader, setLoader] = useState(false);
  const [qrSelectedItem, setQrSelectedItem] = useState(null);

  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();
  const [deleteQrFile, deleteQrFileResponse] = useLazyDeleteDocumentQuery();
  const { fetchChannelDetails } = useFetchChannelDetails();
  const [trackEventAPI] = useTrackEventMutation();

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
  }, [navigation]);

  useEffect(() => {
    if (
      !fetchPaymentQRListResponse.isFetching &&
      fetchPaymentQRListResponse.isSuccess
    ) {
      const dataWithSelected = fetchPaymentQRListResponse.data.map(
        (item, index) => ({
          ...item,
          selected: index === 0,
          id: index + 1,
        })
      );
      setQRcodeData(dataWithSelected);
    }
  }, [
    fetchPaymentQRListResponse.isSuccess,
    fetchPaymentQRListResponse.isFetching,
  ]);

  const fetchPaymentQRListApi = () => {
    fetchPaymentQRList({
      id: 'payment',
      destination: 'workspaces',
      path: `workspaces/${workspaceId}`,
    });
  };

  const onSendPaymentRequest = () => {
    setLoader(true);
    const formData = new FormData();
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
        inviteId: channel?.customerId,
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

    formData.append(
      'activity',
      JSON.stringify({
        type: 'PaymentRequest',
        intent: 'PaymentRequest',
        conversation: { id: channel?.customerId },
        channelId: channel?.id,
        inviteId: channel?.customerId,
        workspaceId: workspaceId,
        text: 'Payment Request',
        sendPaymentRequest: sortedPaymentRequestPayload,
        fileUrl: qrCode[0].file,
        amount: cleanCurrencyString(invoiceState),
        note: noteState,
      })
    );

    postBotMessage({
      body: {
        formData,
        sellerWorkspaceId: workspaceId || channel?.sellerWorkspaceId,
      },
    });
  };

  useEffect(() => {
    if (postBotMessageAPIResponse.isSuccess) {
      trackEventAPI({ eventType: TrackEventType.SEND_PAYMENT_REQUEST });
      fetchChannelDetailsApi();
    }
    if (postBotMessageAPIResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Something went wrong',
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
      setLoader(false);
    }
  }, [postBotMessageAPIResponse]);

  const fetchChannelDetailsApi = () => {
    fetchChannelDetails(
      channel.id,
      workspaceId,
      channel.sellerWorkspaceId,
      () => {
        navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
        setLoader(false);
      },
      () => {
        setLoader(false);
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Something went wrong',
            responseStatus: 'Warning',
            type: ErrorVariants.WARNING,
          })
        );
      }
    );
  };

  const onManagePress = async (item: any) => {
    setQrSelectedItem(item);
    QRManageModalRef.current.present();
  };

  const onQrRemovePress = () => {
    deleteQrFile({
      workspaceId,
      documentType: 'payment',
      entityId: qrSelectedItem?.filename.substring(
        0,
        qrSelectedItem?.filename.lastIndexOf('.')
      ),
      subType: 'qr_code',
    });
  };

  useEffect(() => {
    if (deleteQrFileResponse.isSuccess && deleteQrFileResponse.data) {
      const firstItem = deleteQrFileResponse.data[0];
      if (firstItem && firstItem.url) {
        onQrRemoveFile(firstItem.url);
      } else {
        QRManageModalRef.current.close();
      }
    }
  }, [deleteQrFileResponse]);

  const onQrRemoveFile = async (presignedUrl: string) => {
    RemoveFromS3(presignedUrl);
    fetchPaymentQRListApi();
    QRManageModalRef.current.close();
  };

  const handleSelect = (selectedItem: any) => {
    const updatedQRcodeData = QRcodeData.map((item, idx) => ({
      ...item,
      selected: item.id === selectedItem.id,
    }));
    setQRcodeData(updatedQRcodeData);
  };

  const onEditQrPress = () => {
    QRManageModalRef.current.close();
    navigation.navigate(ZONOAPPROUTES.PAYMENT_ADD_QR_SCREEN, {
      channelName: channel.channelName,
      data: qrSelectedItem,
    });
  };

  return (
    <View style={[globalStyles.flex1]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[globalStyles.pT16, globalStyles.pB80]}
      >
        <View style={[globalStyles.pH16]}>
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
        onAcceptPress={() => {}}
      />
    </View>
  );
};

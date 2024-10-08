import React, { FC, useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  ParsedPaymentDetails,
  PaymentEditableData,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  store,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  UploadFile,
  formatToIndianCurrency,
  SVGS,
  GradientButton,
  PaymentDocumentView,
  ParsedDataView,
  EditPaymentDataModal,
  InputKeyboardType,
  valueRequired,
} from '@zonofi/zono-app';
import { isNull } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { SellerActionStackNavProps } from '../../../navigation';
import Icon from 'react-native-easy-icon';
import { useParseFile, usePublishMessage } from '@zonofi/chats-common';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';

const paymentModeList = [
  { id: 1, name: Strings.CASH, type: 'CASH' },
  { id: 2, name: Strings.CHEQUE, type: 'CHQ' },
  { id: 3, name: Strings.UPI, type: 'UPI' },
  { id: 4, name: 'Demand Draft', type: 'DD' },
  { id: 5, name: 'Bank Transfer', type: 'BNTR' },
  { id: 6, name: 'Net Banking', type: 'NET_BANKING' },
  { id: 7, name: 'Credit Card', type: 'CREDIT_CARD' },
  { id: 8, name: 'Credit Note', type: 'CN' },
  { id: 9, name: 'Wallet', type: 'WALLET' },
  { id: 10, name: 'Online', type: 'ONLINE' },
];

const getValueOrNA = (value: string) => (value ? value : 'N.A.');
const getValueOrEmptyDate = (dateValue: string | null | undefined) =>
  dateValue ? moment(dateValue).format('DD/MM/YYYY') : 'N.A.';

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const { fileSource, contentType } = route?.params;

  const channel = getCurrentChannel(store.getState());
  const { id: channelId, customerId } = channel;
  const user = getUserData(store.getState());
  const { inviteId } = user || {};
  const editPaymentDataModalRef = useRef<BottomSheetModal>(null);

  const [originalMode, setOriginalMode] = useState<string>('');
  const [selectedPaymentMode, setSelectedPaymentMode] = useState<string>('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadFile | null>(null);
  const [parsedData, setParsedData] = useState<PaymentEditableData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [parsedPaymentDetails, setParsedPaymentDetails] =
    useState<ParsedPaymentDetails | null>(null);

  const workspaceId = getWorkspaceId(store.getState());
  const { onParseFile } = useParseFile(workspaceId);
  const { publishBotMessage } = usePublishMessage();

  const onBackdropPress = () => {
    setSelectedPaymentMode(originalMode);
    editPaymentDataModalRef.current?.close();
  };

  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  useEffect(() => {
    parseImage();
  }, [fileSource, contentType]);

  const parseImage = () => {
    if (fileSource && contentType) {
      setIsLoading(true);
      onParseFile(fileSource, contentType, onParseFileSuccess, onError);
      setUploadedFiles({
        path: fileSource,
        type: contentType,
      });
    }
  };

  const onSuccess = (res: any) => {
    setIsLoading(false);
    setParsedPaymentDetails(res);
    setSelectedPaymentMode(res?.paymentMode);
    setOriginalMode(res?.paymentMode);
  };
  const onError = () => {
    setIsLoading(false);
  };

  const onParseFileSuccess = useCallback(
    (parsedText: string) => {
      const activity = {
        type: 'upload',
        intent: 'payment',
        conversation: { id: uuidv4() },
        channelId: channelId,
        inviteId: customerId,
        workspaceId: workspaceId,
        text: parsedText,
        sellerInviteId: inviteId,
        isParse: true,
      };
      publishBotMessage(workspaceId, activity, onSuccess, onError);
    },
    [
      channelId,
      customerId,
      onError,
      onSuccess,
      publishBotMessage,
      inviteId,
      workspaceId,
    ]
  );

  useEffect(() => {
    const modeSpecificDetails = getModeSpecificDetails(selectedPaymentMode);
    setParsedData([...commonPaymentDetails, ...modeSpecificDetails]);
  }, [selectedPaymentMode, parsedPaymentDetails]);

  const onSelectedPaymentMode = (item: string) => {
    setSelectedPaymentMode(item);
  };

  //common payment details
  const commonPaymentDetails = [
    {
      label: Strings.PAYMENT_MODE,
      value: getValueOrNA(String(parsedPaymentDetails?.paymentMode)),
      validationRules: [valueRequired],
    },
    {
      label: 'Payment Date',
      field: 'paymentDate',
      value: getValueOrEmptyDate(parsedPaymentDetails?.paymentDate),
      validationRules: [valueRequired],
    },
    {
      label: 'Amount Paid',
      value: getValueOrNA(
        formatToIndianCurrency(String(parsedPaymentDetails?.amountPaid))
      ),
      field: 'amountPaid',
      keyboardType: InputKeyboardType.PHONE,
      validationRules: [valueRequired],
      prefix: Strings.RUPEE_SIGN,
    },
    {
      label: 'Currency Code',
      value: getValueOrNA(String(parsedPaymentDetails?.currencyCode)),
      field: 'currencyCode',
      keyboardType: InputKeyboardType.TEXT,
      validationRules: [valueRequired],
    },
  ];

  const getModeSpecificDetails = (paymentMode: string) => {
    const modeSpecificDetails: { [key: string]: any[] } = {
      UPI: [
        {
          label: Strings.UPI_ID,
          value: getValueOrNA(String(parsedPaymentDetails?.upiId)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Bank Reference',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Reference Transaction Number',
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      CASH: [
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      CHQ: [
        {
          label: 'Instrument Number',
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Instrument Date',
          value: getValueOrEmptyDate(parsedPaymentDetails?.instrumentDate),
        },
        {
          label: Strings.BANK_NAME,
          value: getValueOrNA(String(parsedPaymentDetails?.bankName)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Bank Account Number',
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Clearing Date',
          value: getValueOrEmptyDate(parsedPaymentDetails?.clearingDate),
        },
      ],
      DD: [
        {
          label: 'Instrument Number',
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Instrument Date',
          value: getValueOrEmptyDate(parsedPaymentDetails?.instrumentDate),
        },
        {
          label: Strings.BANK_NAME,
          value: getValueOrNA(String(parsedPaymentDetails?.bankName)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Clearing Date',
          value: getValueOrEmptyDate(parsedPaymentDetails?.clearingDate),
        },
      ],
      BNTR: [
        {
          label: 'Bank Reference',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.BANK_NAME,
          value: getValueOrNA(String(parsedPaymentDetails?.bankName)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Bank Account Number',
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Reference Transaction Number',
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      ONLINE: [
        {
          label: 'Payment Provider',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Payment Reference Code',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Reference Transaction Number',
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      WALLET: [
        {
          label: 'Payment Provider',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Payment Reference Code',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Reference Transaction Number',
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      CN: [
        {
          label: 'Payment Reference Code',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      NET_BANKING: [
        {
          label: 'Bank Reference',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.BANK_NAME,
          value: getValueOrNA(String(parsedPaymentDetails?.bankName)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Bank Account Number',
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Reference Transaction Number',
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      CREDIT_CARD: [
        {
          label: 'Card Number',
          value: getValueOrNA(String(parsedPaymentDetails?.cardNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Card Type',
          value: getValueOrNA(String(parsedPaymentDetails?.cardType)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Card Network',
          value: getValueOrNA(String(parsedPaymentDetails?.cardNetwork)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Payment Provider',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Payment Reference Code',
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Narration',
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: 'Reference Transaction Number',
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
    };

    return modeSpecificDetails[paymentMode] || [];
  };

  const documentActions = [
    {
      icon: <SVGS.FirmEdit />,
      label: Strings.EDIT,
      onPress: () => editPaymentDataModalRef.current?.present(),
      style: [globalStyles.mT4, globalStyles.mB20],
      textStyle: [globalStyles.mL2],
      disable: isLoading,
    },
    {
      icon: (
        <Icon
          type={'ionicon'}
          name={'reload'}
          size={17}
          color={colors['lightTheme'].brandiesBlue}
        />
      ),
      label: Strings.REPHRASE_IMAGE,
      onPress: parseImage,
      style: [globalStyles.mL4],
      textStyle: [globalStyles.mL6],
      disable: isLoading,
    },
  ];

  const onSendConfirmation = () => {};

  const handleSave = (data: PaymentEditableData[]) => {
    setParsedData(data);
    editPaymentDataModalRef.current?.close();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.COLLECT_PAYMENT}
        onCrossPress={onBackPress}
        subHeaderText={`${Strings.THREADS} / ${channel.channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
      />

      <View style={[globalStyles.flex1, globalStyles.m16]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[globalStyles.pB80]}
        >
          <PaymentDocumentView
            uploadedFiles={uploadedFiles}
            onRemoveFile={() => setUploadedFiles(null)}
          />

          <ParsedDataView
            parsedData={parsedData}
            docActions={documentActions}
            loading={isLoading}
          />
        </ScrollView>
      </View>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom0,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onSendConfirmation}
          text={Strings.SEND_FOR_CONFIRM}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isLoading || isNull(uploadedFiles)}
        />
      </View>
      <EditPaymentDataModal
        ref={editPaymentDataModalRef}
        onLeftTextPress={onBackdropPress}
        onBackdropPress={() => {}}
        paymentEditableData={parsedData}
        paymentModeList={paymentModeList}
        onSave={handleSave}
        selectedPaymentMode={selectedPaymentMode}
        //@ts-ignore
        onSelectedPaymentMode={onSelectedPaymentMode}
      />
    </View>
  );
};

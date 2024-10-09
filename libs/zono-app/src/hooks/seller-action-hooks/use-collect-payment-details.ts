import { useCallback, useEffect, useRef, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ErrorVariants,
  ParsedPaymentDetails,
  PaymentEditableData,
  dispatch,
  getCurrentChannel,
  getOriginalMode,
  getPaymentType,
  getUserData,
  getWorkspaceId,
  showToast,
  store,
  updateExtraData,
  useAppSelector,
  useCreatePaymentTransactionMutation,
} from '@zonofi/seller-rtk-store';
import { useParseFile, usePublishMessage } from '@zonofi/chats-common';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import {
  InputKeyboardType,
  Strings,
  ZONOAPPROUTES,
  formatToIndianCurrency,
  valueRequired,
} from '@zonofi/zono-app';
import { useNavigation } from '@react-navigation/native';

const paymentModeList = [
  { id: 1, name: Strings.CASH, type: 'CASH' },
  { id: 2, name: Strings.CHEQUE, type: 'CHQ' },
  { id: 3, name: Strings.UPI, type: 'UPI' },
  { id: 4, name: Strings.DEMAND_DRAFT, type: 'DD' },
  { id: 5, name: Strings.BANK_TRANSFER, type: 'BNTR' },
  { id: 6, name: Strings.NET_BANKING, type: 'NET_BANKING' },
  { id: 7, name: Strings.CREDIT_CARD, type: 'CREDIT_CARD' },
  { id: 8, name: Strings.CREDIT_NOTE, type: 'CN' },
  { id: 9, name: Strings.WALLET, type: 'WALLET' },
  { id: 10, name: Strings.ONLINE, type: 'ONLINE' },
];

const getValueOrNA = (value: string) => (value ? value : 'N.A.');
const getValueOrEmptyDate = (dateValue: string | null | undefined) =>
  dateValue ? moment(dateValue).format('DD/MM/YYYY') : 'N.A.';

export const useCollectPaymentDetails = (
  fileSource: string | null,
  contentType: string | null
) => {
  const channel = getCurrentChannel(store.getState());
  const {
    id: channelId,
    customerId,
    channelName,
    sellerWorkspaceId,
    customerInfo,
  } = channel;
  const user = getUserData(store.getState());
  const { id: userId, inviteId } = user || {};

  // References
  const editPaymentDataModalRef = useRef<BottomSheetModal>(null);

  // States
  const [selectedPaymentMode, setSelectedPaymentMode] = useState<string>('');
  const [uploadedFiles, setUploadedFiles] = useState<any | null>(null);
  const [parsedData, setParsedData] = useState<PaymentEditableData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [parsedPaymentDetails, setParsedPaymentDetails] =
    useState<ParsedPaymentDetails | null>(null);

  // Workspace and hooks
  const workspaceId = getWorkspaceId(store.getState());
  const { onParseFile } = useParseFile(workspaceId);
  const { publishBotMessage } = usePublishMessage();

  // Original mode from the store
  const originalMode = useAppSelector(getOriginalMode) ?? '';
  const paymentType = useAppSelector(getPaymentType) ?? '';

  // Navigation
  const navigation = useNavigation();

  const [createPaymentTransaction, createPaymentTransactionResponse] =
    useCreatePaymentTransactionMutation();

  const backdropPress = () => {
    setSelectedPaymentMode(originalMode);
    editPaymentDataModalRef.current?.close();
  };

  const onBackPress = () => {
    dispatch(updateExtraData());
    navigation.canGoBack() && navigation.goBack();
  };

  useEffect(() => {
    parseImage();
  }, [fileSource, contentType]);

  useEffect(() => {
    if (
      createPaymentTransactionResponse.isSuccess &&
      createPaymentTransactionResponse.data
    ) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.PAYMENT_CONFIRMATION_SCREEN, {
        amount: formatToIndianCurrency(
          createPaymentTransactionResponse.data.amountPaid
        ),
        type: selectedPaymentMode,
      });
    }
  }, [createPaymentTransactionResponse]);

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
    dispatch(
      updateExtraData({
        originalMode: res?.paymentMode,
        paymentType: res?.paymentType,
      })
    );
  };

  const onError = () => {
    setIsLoading(false);
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: Strings.SOMETHING_WENT_WRONG,
        canDisplay: true,
        responseStatus: '',
      })
    );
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
      label: Strings.PAYMENT_DATE,
      value: getValueOrEmptyDate(parsedPaymentDetails?.paymentDate),
      validationRules: [valueRequired],
    },
    {
      label: Strings.AMOUNT_PAID,
      value: getValueOrNA(
        formatToIndianCurrency(String(parsedPaymentDetails?.amountPaid))
      ),
      keyboardType: InputKeyboardType.PHONE,
      validationRules: [valueRequired],
      prefix: Strings.RUPEE_SIGN,
    },
    {
      label: Strings.CURRENCY_CODE,
      value: getValueOrNA(String(parsedPaymentDetails?.currencyCode)),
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
          label: Strings.BANK_REFERNCE,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.REFERENCE_TRANSACTION_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      CASH: [
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      CHQ: [
        {
          label: Strings.INSTRUMENT_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.INSTRUMENT_DATE,
          value: getValueOrEmptyDate(parsedPaymentDetails?.instrumentDate),
        },
        {
          label: Strings.BANK_NAME,
          value: getValueOrNA(String(parsedPaymentDetails?.bankName)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.BANK_ACCOUNT_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.CLEARING_DATE,
          value: getValueOrEmptyDate(parsedPaymentDetails?.clearingDate),
        },
      ],
      DD: [
        {
          label: Strings.INSTRUMENT_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.INSTRUMENT_DATE,
          value: getValueOrEmptyDate(parsedPaymentDetails?.instrumentDate),
        },
        {
          label: Strings.BANK_NAME,
          value: getValueOrNA(String(parsedPaymentDetails?.bankName)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.CLEARING_DATE,
          value: getValueOrEmptyDate(parsedPaymentDetails?.clearingDate),
        },
      ],
      BNTR: [
        {
          label: Strings.BANK_REFERNCE,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.BANK_NAME,
          value: getValueOrNA(String(parsedPaymentDetails?.bankName)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.BANK_ACCOUNT_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.REFERENCE_TRANSACTION_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      ONLINE: [
        {
          label: Strings.PAYMENT_PROVIDER,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.PAYMENT_REFERENCE_CODE,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.REFERENCE_TRANSACTION_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      WALLET: [
        {
          label: Strings.PAYMENT_PROVIDER,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.PAYMENT_REFERENCE_CODE,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.REFERENCE_TRANSACTION_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      CN: [
        {
          label: Strings.PAYMENT_REFERENCE_CODE,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      NET_BANKING: [
        {
          label: Strings.BANK_REFERNCE,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.BANK_NAME,
          value: getValueOrNA(String(parsedPaymentDetails?.bankName)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.BANK_ACCOUNT_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.REFERENCE_TRANSACTION_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
      CREDIT_CARD: [
        {
          label: Strings.CARD_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.cardNumber)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.CARD_TYPE,
          value: getValueOrNA(String(parsedPaymentDetails?.cardType)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.CARD_NETWORK,
          value: getValueOrNA(String(parsedPaymentDetails?.cardNetwork)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.PAYMENT_PROVIDER,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.PAYMENT_REFERENCE_CODE,
          value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.NARRATION,
          value: getValueOrNA(String(parsedPaymentDetails?.narration)),
          keyboardType: InputKeyboardType.TEXT,
        },
        {
          label: Strings.REFERENCE_TRANSACTION_NUMBER,
          value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
          keyboardType: InputKeyboardType.TEXT,
        },
      ],
    };

    return modeSpecificDetails[paymentMode] || [];
  };

  const onSendConfirmation = () => {
    const payload = {
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      buyerWorkspaceId: customerInfo.invitedWorkspaceId,
      inviteId: customerId,
      createdBy: userId,

      paymentDate: '',
      amountPaid: 0,
      allocatedAmount: 0,
      currencyCode: '',
      paymentMode: '',
      bankReference: '',
      paymentRefCode: '',
      bankName: '',
      bankAccountNumber: '',
      upiId: '',
      paymentType: paymentType === 'ONLINE' ? 'ONLN' : 'OFLN',
    };

    parsedData.forEach((item) => {
      const value = item.value === 'N.A.' ? '' : item.value;

      switch (item.label) {
        case Strings.PAYMENT_MODE:
          payload.paymentMode = value?.toLowerCase();
          break;
        case Strings.PAYMENT_DATE:
          payload.paymentDate = value
            ? moment(value, 'DD/MM/YYYY').toISOString()
            : '';
          break;
        case Strings.AMOUNT_PAID:
          payload.amountPaid = parseFloat(value) || 0;
          payload.allocatedAmount = parseFloat(value) || 0;
          break;
        case Strings.CURRENCY_CODE:
          payload.currencyCode = value;
          break;
        case Strings.UPI_ID:
          payload.upiId = value;
          break;
        case Strings.BANK_REFERNCE:
          payload.bankReference = value;
          break;
        case Strings.REFERENCE_TRANSACTION_NUMBER:
          payload.paymentRefCode = value;
          break;
        case Strings.BANK_NAME:
          payload.bankName = value;
          break;
        case Strings.BANK_ACCOUNT_NUMBER:
          payload.bankAccountNumber = value;
          break;
        default:
          break;
      }
    });

    // Validation before API call
    const errors = [];
    if (!payload.paymentDate) {
      errors.push(Strings.PAYMENT_DATE + ' is required');
    }
    if (!payload.amountPaid) {
      errors.push(Strings.AMOUNT_PAID + ' is required');
    }
    if (!payload.paymentRefCode) {
      errors.push(Strings.REFERENCE_TRANSACTION_NUMBER + ' is required');
    }

    if (errors.length > 0) {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: errors.join('\n'),
          canDisplay: true,
          responseStatus: 'error',
        })
      );
      return;
    }

    createPaymentTransaction(payload);
  };

  const handleSave = (data: PaymentEditableData[]) => {
    setParsedData(data);
    editPaymentDataModalRef.current?.close();
  };

  return {
    channelName,
    editPaymentDataModalRef,
    selectedPaymentMode,
    uploadedFiles,
    parsedData,
    isLoading,
    handleSave,
    backdropPress,
    onBackPress,
    onSendConfirmation,
    onSelectedPaymentMode,
    parseImage,
    paymentModeList,
    setUploadedFiles,
    createPaymentTransactionResponse,
  };
};

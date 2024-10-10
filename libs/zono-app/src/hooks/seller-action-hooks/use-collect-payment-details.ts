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
  useGetSignUrlMutation,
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
import { isEmpty, isUndefined } from 'lodash';
import { UploadToS3 } from '@zonofi/common';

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

const excludedPaymentModes = ['CASH', 'CHQ', 'DD', 'cash', 'chq', 'dd'];

const getValueOrNA = (value: string) =>
  !isEmpty(value) || !isUndefined(value) ? value : 'N.A.';

const getValueOrEmptyDate = (dateValue: string | undefined) =>
  !isEmpty(dateValue) || !isUndefined(dateValue)
    ? moment(dateValue).format('DD/MM/YYYY')
    : 'N.A.';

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
  console.log('channel----------------->', channel);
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
  const [loader, setLoader] = useState(false);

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
  const [getSignUrl, getSignUrlResponse] = useGetSignUrlMutation();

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
      const payload = {
        channelId: channelId,
        contentType: `image/${contentType}`,
        destination: 'channels',
        fileName: fileSource,
        messageId: uuidv4(),
        method: 'put',
        type: `image/${contentType}`,
        userId: userId,
      };

      console.log('payload----------------->', payload);
      // getSignUrl(payload);
      //@ts-ignore
      // navigation.navigate(ZONOAPPROUTES.PAYMENT_CONFIRMATION_SCREEN, {
      //   amount: formatToIndianCurrency(
      //     createPaymentTransactionResponse.data.amountPaid
      //   ),
      //   type: selectedPaymentMode,
      // });
    }
    if (createPaymentTransactionResponse.isError) {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: 'createPaymentTransactionResponse.error',
          canDisplay: true,
          responseStatus: 'error',
        })
      );
      return;
    }
  }, [createPaymentTransactionResponse]);

  useEffect(() => {
    if (getSignUrlResponse.isSuccess) {
      const { presignedUrl } = getSignUrlResponse.data;
      onUploadFile(presignedUrl);
    }
  }, [getSignUrlResponse]);

  const onUploadFile = async (presignedUrl: string) => {
    const uploadFile = {
      type: uploadedFiles?.type as string,
      uri: uploadedFiles?.file as unknown as string,
    };

    await UploadToS3(presignedUrl, uploadFile);
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.PAYMENT_CONFIRMATION_SCREEN, {
      amount: formatToIndianCurrency(
        createPaymentTransactionResponse.data.amountPaid
      ),
      type: selectedPaymentMode,
    });
    setLoader(false);
  };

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
    if (!isEmpty(res) && !isUndefined(res)) {
      setParsedPaymentDetails(res);
      setSelectedPaymentMode(res?.paymentMode);
      dispatch(
        updateExtraData({
          originalMode: res?.paymentMode ?? '',
          paymentType: res?.paymentType ?? '',
        })
      );
    }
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
    const commonModesFields = {
      bankReference: {
        label: Strings.BANK_REFERNCE,
        value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
        keyboardType: InputKeyboardType.TEXT,
      },
      paymentRefCode: {
        label: Strings.REFERENCE_TRANSACTION_NUMBER,
        value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
        keyboardType: InputKeyboardType.TEXT,
      },
      narration: {
        label: Strings.NARRATION,
        value: getValueOrNA(String(parsedPaymentDetails?.narration)),
        keyboardType: InputKeyboardType.TEXT,
      },
      bankName: {
        label: Strings.BANK_NAME,
        value: getValueOrNA(String(parsedPaymentDetails?.bankName)),
        keyboardType: InputKeyboardType.TEXT,
      },
      instrumentNumber: {
        label: Strings.INSTRUMENT_NUMBER,
        value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
        keyboardType: InputKeyboardType.TEXT,
      },
      instrumentDate: {
        label: Strings.INSTRUMENT_DATE,
        value: getValueOrEmptyDate(parsedPaymentDetails?.instrumentDate),
      },
      clearingDate: {
        label: Strings.CLEARING_DATE,
        value: getValueOrEmptyDate(parsedPaymentDetails?.clearingDate),
      },
      bankAccountNumber: {
        label: Strings.BANK_ACCOUNT_NUMBER,
        value: getValueOrNA(String(parsedPaymentDetails?.bankAccountNumber)),
        keyboardType: InputKeyboardType.TEXT,
      },
      paymentProvider: {
        label: Strings.PAYMENT_PROVIDER,
        value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
        keyboardType: InputKeyboardType.TEXT,
      },
      cardNumber: {
        label: Strings.CARD_NUMBER,
        value: getValueOrNA(String(parsedPaymentDetails?.cardNumber)),
        keyboardType: InputKeyboardType.TEXT,
      },
      cardType: {
        label: Strings.CARD_TYPE,
        value: getValueOrNA(String(parsedPaymentDetails?.cardType)),
        keyboardType: InputKeyboardType.TEXT,
      },
      cardNetwork: {
        label: Strings.CARD_NETWORK,
        value: getValueOrNA(String(parsedPaymentDetails?.cardNetwork)),
        keyboardType: InputKeyboardType.TEXT,
      },
    };

    const modeSpecificDetails: { [key: string]: any[] } = {
      UPI: [
        {
          label: Strings.UPI_ID,
          value: getValueOrNA(String(parsedPaymentDetails?.upiId)),
          keyboardType: InputKeyboardType.TEXT,
        },
        commonModesFields.bankReference,
        commonModesFields.paymentRefCode,
        commonModesFields.narration,
      ],
      CASH: [commonModesFields.narration],
      CHQ: [
        commonModesFields.instrumentNumber,
        commonModesFields.instrumentDate,
        commonModesFields.bankName,
        commonModesFields.bankAccountNumber,
        commonModesFields.narration,
        commonModesFields.clearingDate,
      ],
      DD: [
        commonModesFields.instrumentNumber,
        commonModesFields.instrumentDate,
        commonModesFields.bankName,
        commonModesFields.narration,
        commonModesFields.clearingDate,
      ],
      BNTR: [
        commonModesFields.bankReference,
        commonModesFields.bankName,
        commonModesFields.bankAccountNumber,
        commonModesFields.narration,
        commonModesFields.paymentRefCode,
      ],
      ONLINE: [
        commonModesFields.paymentProvider,
        commonModesFields.bankReference,
        commonModesFields.narration,
        commonModesFields.paymentRefCode,
      ],
      WALLET: [
        commonModesFields.paymentProvider,
        commonModesFields.bankReference,
        commonModesFields.narration,
        commonModesFields.paymentRefCode,
      ],
      CN: [commonModesFields.bankReference, commonModesFields.narration],
      NET_BANKING: [
        commonModesFields.bankReference,
        commonModesFields.bankName,
        commonModesFields.bankAccountNumber,
        commonModesFields.narration,
        commonModesFields.paymentRefCode,
      ],
      CREDIT_CARD: [
        commonModesFields.cardNumber,
        commonModesFields.cardType,
        commonModesFields.cardNetwork,
        commonModesFields.paymentProvider,
        commonModesFields.bankReference,
        commonModesFields.narration,
        commonModesFields.paymentRefCode,
      ],
    };

    return modeSpecificDetails[paymentMode] || [];
  };
  const onSendConfirmation = () => {
    setLoader(true);
    const payload = {
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      buyerWorkspaceId: customerInfo?.invitedWorkspaceId,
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

    if (!excludedPaymentModes.includes(payload.paymentMode)) {
      if (
        isEmpty(payload.paymentRefCode) ||
        payload.paymentRefCode === 'N.A.'
      ) {
        errors.push(Strings.REFERENCE_TRANSACTION_NUMBER + ' is required');
      }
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

import { useEffect, useRef, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ChannelDetails,
  ErrorVariants,
  ParsedPaymentDetails,
  PaymentActionMessage,
  PaymentEditableData,
  dispatch,
  getCurrentChannel,
  getOriginalMode,
  getPaymentType,
  getSelectedMessage,
  getUserData,
  getWorkspaceId,
  hideToast,
  showToast,
  store,
  updateExtraData,
  useAppSelector,
  useCreatePaymentTransactionMutation,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import {
  UploadFileToBotApi,
  convertToUTC,
  formatTo12Hour,
  formatToIndianCurrency,
  getValueOrEmptyDate,
  getValueOrNA,
} from '../../helpers';
import { getPresignedUrl, usePublishMessage } from '@zonofi/chats-common';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';
import { isEmpty, isNull } from 'lodash';
import { Media, MessagePayload, MessageType, UploadToS3 } from '@zonofi/common';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { ZONOAPPROUTES } from '../../constants';
import { Encoding, InputKeyboardType } from '../../types';
import { Strings } from '../../locales';
import { usePubNub } from 'pubnub-react';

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

const getPaymentModeName = (type: string | undefined): string => {
  const mode = paymentModeList.find((item) => item.type === type);
  return mode ? mode.name : 'N.A.';
};

const defaultParsedPaymentDetails: ParsedPaymentDetails = {
  paymentDate: 'N.A.',
  amountPaid: 'N.A.',
  currencyCode: 'N.A.',
  paymentMode: 'N.A.',
  paymentRefCode: 'N.A.',
  paymentTime: 'N.A.',
};

export const useCollectPaymentDetails = (
  fileSource?: string | null,
  contentType?: string | null,
  paymentId?: string
) => {
  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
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
  const collectPaymentModalRef = useRef<BottomSheetModal>(null);

  // States
  const [rejectLoader, setRejectLoader] = useState(false);
  const [mediafile, setMediafile] = useState<any | null>(null);
  const [selectedPaymentMode, setSelectedPaymentMode] = useState<string>('');
  const [uploadedFiles, setUploadedFiles] = useState<any | null>(null);
  const [parsedData, setParsedData] = useState<PaymentEditableData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [parsedSuccess, setIsParsedSuccess] = useState(false);
  const [parsedPaymentDetails, setParsedPaymentDetails] =
    useState<ParsedPaymentDetails | null>(null);
  const [creatPaymentLoader, setCreatPaymentLoader] = useState(false);
  const [fetchPaymentDetails, fetchPaymentDetailsResponse] =
    useLazyGetIndividualPaymentsQuery();

  // Workspace and hooks
  const workspaceId = getWorkspaceId(store.getState());
  const { publishMessage, publishBotMessage } = usePublishMessage();
  const { envelope } = useAppSelector(getSelectedMessage) || {};
  const { timetoken, message } = envelope || {};
  const { _id: messageId } = message || {};
  const pubnub = usePubNub();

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

  useEffect(() => {
    if (fileSource && contentType) {
      setMediafile({ fileSource, contentType });
    }
  }, []);

  useEffect(() => {
    if (paymentId) {
      setIsLoading(true);
      fetchPaymentDetails({
        paymentId,
        includeSettlement: true,
        workspaceId,
        sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      });
    }
  }, []);

  useEffect(() => {
    if (
      fetchPaymentDetailsResponse.isSuccess &&
      fetchPaymentDetailsResponse.data
    ) {
      setParsedPaymentDetails(fetchPaymentDetailsResponse.data);
      setIsParsedSuccess(true);

      const { paymentMode = '', paymentType = '' } =
        fetchPaymentDetailsResponse.data;
      setSelectedPaymentMode(paymentMode);
      dispatch(
        updateExtraData({
          originalMode: paymentMode,
          paymentType,
        })
      );
      setIsLoading(false);
    } else if (fetchPaymentDetailsResponse.isError) {
      setIsLoading(false);
      errorToastMessage(Strings.SOMETHING_WENT_WRONG);
    }
  }, [fetchPaymentDetailsResponse]);

  const errorToastMessage = (message: string) => {
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: message,
        canDisplay: true,
        responseStatus: 'error',
      })
    );
    setTimeout(() => {
      dispatch(hideToast());
    }, 2000);
  };

  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  useEffect(() => {
    return () => {
      dispatch(
        updateExtraData({
          originalMode: '',
          paymentType: '',
        })
      );
    };
  }, []);

  useEffect(() => {
    parseImage();
  }, [mediafile]);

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
    } else if (createPaymentTransactionResponse.isError) {
      errorToastMessage(
        //@ts-ignore
        createPaymentTransactionResponse.error?.data?.message ||
          Strings.SOMETHING_WENT_WRONG
      );
    }
  }, [createPaymentTransactionResponse]);

  const parseImage = async () => {
    if (mediafile) {
      setIsLoading(true);
      setUploadedFiles({
        path: mediafile?.fileSource,
        type: mediafile?.contentType,
      });
      const file = {
        fileSource: String(mediafile?.fileSource),
        contentType: String(mediafile?.contentType),
      };
      const activity = {
        type: 'upload',
        intent: 'payment',
        conversation: { id: uuidv4() },
        channelId: channelId,
        inviteId: customerId,
        workspaceId: workspaceId,
        sellerInviteId: inviteId,
        text: 'Payment',
        isParse: true,
      };

      await UploadFileToBotApi(
        sellerWorkspaceId || workspaceId,
        file,
        activity,
        onSuccess,
        onError
      );
    }
  };

  const onSuccess = (res: any) => {
    setIsLoading(false);
    const isInvalidResponse = !res || isEmpty(res) || isNull(res);
    setParsedPaymentDetails(
      isInvalidResponse ? defaultParsedPaymentDetails : res
    );

    if (!isInvalidResponse) {
      setIsParsedSuccess(true);
      const { paymentMode = '', paymentType = '' } = res;
      setSelectedPaymentMode(paymentMode);
      dispatch(
        updateExtraData({
          originalMode: paymentMode,
          paymentType,
        })
      );
    }
  };

  const onError = () => {
    setIsLoading(false);
    setIsParsedSuccess(false);
    setParsedPaymentDetails(defaultParsedPaymentDetails);
    errorToastMessage(Strings.NOT_ABLE_PARSE);
  };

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
      value: getPaymentModeName(parsedPaymentDetails?.paymentMode),
    },
    {
      label: Strings.PAYMENT_DATE,
      value: getValueOrEmptyDate(parsedPaymentDetails?.paymentDate),
    },
    {
      label: Strings.PAYMENT_TIME,
      value: getValueOrNA(
        formatTo12Hour(String(parsedPaymentDetails?.paymentTime))
      ),
    },
    {
      label: Strings.AMOUNT_PAID,
      value: getValueOrNA(String(parsedPaymentDetails?.amountPaid)),
      keyboardType: InputKeyboardType.PHONE,
      prefix: Strings.RUPEE_SIGN,
    },
    {
      label: Strings.CURRENCY_CODE,
      value: getValueOrNA(String(parsedPaymentDetails?.currencyCode)),
      keyboardType: InputKeyboardType.TEXT,
    },
    {
      label: Strings.PAYMENT_REFERENCE_CODE,
      value: getValueOrNA(String(parsedPaymentDetails?.paymentRefCode)),
      keyboardType: InputKeyboardType.TEXT,
    },
  ];

  const getModeSpecificDetails = (paymentMode: string) => {
    const commonModesFields = {
      upiId: {
        label: Strings.UPI_ID,
        value: getValueOrNA(String(parsedPaymentDetails?.upiId)),
        keyboardType: InputKeyboardType.TEXT,
      },
      bankReference: {
        label: Strings.BANK_REFERNCE,
        value: getValueOrNA(String(parsedPaymentDetails?.bankReference)),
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
        commonModesFields.upiId,
        commonModesFields.bankReference,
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
      ],
      ONLINE: [
        commonModesFields.paymentProvider,
        commonModesFields.bankReference,
        commonModesFields.narration,
      ],
      WALLET: [
        commonModesFields.paymentProvider,
        commonModesFields.bankReference,
        commonModesFields.narration,
      ],
      CN: [commonModesFields.bankReference, commonModesFields.narration],
      NET_BANKING: [
        commonModesFields.bankReference,
        commonModesFields.bankName,
        commonModesFields.bankAccountNumber,
        commonModesFields.narration,
      ],
      CREDIT_CARD: [
        commonModesFields.cardNumber,
        commonModesFields.cardType,
        commonModesFields.cardNetwork,
        commonModesFields.paymentProvider,
        commonModesFields.bankReference,
        commonModesFields.narration,
      ],
    };

    return modeSpecificDetails[paymentMode] || [];
  };

  // Function to prepare payment payload
  const createPaymentPayload = () => {
    const payload = {
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      buyerWorkspaceId: customerInfo?.invitedWorkspaceId,
      inviteId: String(customerId),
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
      instrumentNumber: '',
      doctype: 'PYMNT',
    };

    let paymentDate = '';
    let paymentTime = '';

    parsedData.forEach((item) => {
      const value = item.value === 'N.A.' ? '' : item.value;

      switch (item.label) {
        case Strings.PAYMENT_MODE:
          {
            const selectedMode = paymentModeList.find(
              (mode) => mode.name === value
            );
            payload.paymentMode = selectedMode ? selectedMode.type : '';
          }
          break;
        case Strings.AMOUNT_PAID:
          payload.amountPaid = Number(value.replace(/,/g, '')) || 0;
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
        case Strings.PAYMENT_REFERENCE_CODE:
          payload.paymentRefCode = value;
          break;
        case Strings.BANK_NAME:
          payload.bankName = value;
          break;
        case Strings.BANK_ACCOUNT_NUMBER:
          payload.bankAccountNumber = value;
          break;
        case Strings.PAYMENT_DATE:
          paymentDate = value;
          break;
        case Strings.PAYMENT_TIME:
          paymentTime = value;
          break;
        case Strings.INSTRUMENT_NUMBER:
          if (value) {
            payload.instrumentNumber = value;
          }
          break;
        default:
          break;
      }
    });

    if (paymentDate) {
      if (!paymentTime || paymentTime === 'N.A.') {
        const currentTime = new Date().toISOString().split('T')[1];
        payload.paymentDate = `${paymentDate.split('T')[0]}T${currentTime}`;
      } else {
        payload.paymentDate = convertToUTC(paymentDate, paymentTime);
      }
    }
    return payload;
  };

  // Function to validate the payment payload
  const validatePaymentPayload = (payload: ParsedPaymentDetails) => {
    const errors = [];
    if (!payload.paymentDate || payload.paymentDate === 'N.A.') {
      errors.push(`${Strings.PAYMENT_DATE} is required`);
    }
    if (!payload.amountPaid || payload.amountPaid === 'N.A.') {
      errors.push(`${Strings.AMOUNT_PAID} is required`);
    }
    if (!payload.paymentRefCode || payload.paymentRefCode === 'N.A.') {
      errors.push(`${Strings.PAYMENT_REFERENCE_CODE} is required`);
    }
    return errors;
  };

  // Function to show error toast
  const validationToast = (errors: any[]) => {
    setCreatPaymentLoader(false);
    const message = errors.join('\n');
    errorToastMessage(message);
  };

  // Function to handle file upload
  const handleFileUpload = async (messageId: string) => {
    const fileId = uuidv4();
    const fileName = uuidv4();
    const fileType = contentType;
    const fileUri = uploadedFiles?.path;
    const fileInfo = {
      _id: fileId,
      name: fileName,
      cntType: String(fileType),
    };

    const presignedUrl = await getPresignedUrl(
      channelId,
      messageId,
      fileInfo,
      'put'
    );
    const fileData = await ReactNativeBlobUtil.fs.readFile(
      fileUri,
      Encoding.BASE_64
    );

    await UploadToS3(presignedUrl, {
      uri: fileData,
      type: String(fileType),
    });

    return fileInfo;
  };

  const publishMessageWithMedia = async (
    fileInfo: Media,
    messageId: string
  ) => {
    const message = {
      _id: messageId,
      text: '',
      type: MessageType.MEDIA,
      sId: user.id,
      cId: channel?.id,
      cAt: moment().valueOf(),
      user: {
        firstName: user?.firstName,
        lastName: user?.lastName,
        mobile: user?.mobile,
        email: user?.email,
        id: user?.id,
      },
      media: [fileInfo],
      chnType: channel?.channelType,
      _v: 2,
    } as MessagePayload;

    await publishMessage(channelId, message);
  };

  const onSendConfirmation = async () => {
    try {
      setCreatPaymentLoader(true);
      const messageId = uuidv4() as string;

      // Prepare payload
      const payload = createPaymentPayload();
      // Validate required fields
      const validationErrors = validatePaymentPayload(payload);
      if (validationErrors.length) {
        validationToast(validationErrors);
        return;
      }

      // Handle file upload
      const fileInfo = await handleFileUpload(messageId);

      // Publish message
      await publishMessageWithMedia(fileInfo, messageId);

      // Create payment transaction
      await createPaymentTransaction(payload);
    } finally {
      setCreatPaymentLoader(false);
    }
  };

  const handleSave = (data: PaymentEditableData[]) => {
    const updatedData = data.map((item) => {
      if (item.label === Strings.PAYMENT_MODE) {
        const paymentModeName = getPaymentModeName(item.value);
        return { ...item, value: paymentModeName };
      }
      return item;
    });

    setParsedData(updatedData);
    editPaymentDataModalRef.current?.close();
  };

  const handleUploadPic = (media: { path: string; mime: string }) => {
    setMediafile({ fileSource: media.path, contentType: media.mime });
    collectPaymentModalRef.current?.close();
  };

  const onAcceptPress = () => {
    const payload = createPaymentPayload();
    createPaymentTransaction({ ...payload, isConfirmed: true });
  };

  const onRejectPress = async () => {
    setRejectLoader(true);
    const botMsgData: PaymentActionMessage = {
      type: 'reject',
      intent: 'payment',
      conversation: { id: customerId || '' },
      channelId: channelId || '',
      inviteId: customerId || '',
      workspaceId,
      text: 'Reject Payment',
      paymentId: String(paymentId),
    };
    const onSuccess = () => {
      pubnub.addMessageAction({
        channel: channelId,
        messageTimetoken: timetoken as string,
        action: {
          type: 'rejectPayment',
          value: messageId || '',
        },
      });
      setRejectLoader(false);
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    };

    const onError = () => {
      setRejectLoader(false);
    };

    await publishBotMessage(
      sellerWorkspaceId || workspaceId,
      botMsgData,
      onSuccess,
      onError
    );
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
    createPaymentTransactionLoading: creatPaymentLoader,
    collectPaymentModalRef,
    handleUploadPic,
    parsedSuccess,
    onAcceptPress,
    acceptLoader: createPaymentTransactionResponse.isLoading,
    onRejectPress,
    rejectLoader,
  };
};

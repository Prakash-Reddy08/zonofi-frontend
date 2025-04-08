import React, {
  FC,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  SVGS,
  Text,
  colors,
  Divider,
  Strings,
  TopHeader,
  ACTUAL_WIDTH,
  globalStyles,
  ACTUAL_HEIGHT,
  ScreenWrapper,
  AnimatedPicker,
  GradientButton,
  formatTo12Hour,
  PaymentModeType,
  CollectMediaItem,
  PaymentFieldKeys,
  MoreOptionTootlip,
  AnimatedTextInput,
  InputKeyboardType,
  AnimatedDatePicker,
  AnimatedTimePicker,
  UploadFileToBotApi,
  MoreOptionToolTipItem,
  CollectPaymentModalRef,
  formatToIndianCurrency,
  CollectPaymentModalGroup,
  SellerActionStackNavProps,
  convertToUTC,
  ZONOAPPROUTES,
  sanitizeValue,
} from '@zonofi/zono-app';
import {
  store,
  dispatch,
  showToast,
  ErrorVariants,
  ChannelDetails,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  useCreatePaymentTransactionMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import Icon from 'react-native-easy-icon';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { UploadToS3 } from '@zonofi/common';

// Types
type PaymentDetailValue = string | number | undefined;
type PaymentDetailsState = Record<string, PaymentDetailValue>;
interface MediaState {
  files: CollectMediaItem[];
  error: string;
}

interface MediaFileState {
  selectedFile: CollectMediaItem | null;
  isParse: boolean;
  isParsingLoader: boolean;
  isMenuSelection: boolean;
}

const initialPaymentModeData = [
  { label: PaymentModeType.CASH, value: PaymentModeType.CASH },
  { label: PaymentModeType.CHQ, value: PaymentModeType.CHQ },
  { label: PaymentModeType.UPI, value: PaymentModeType.UPI },
  { label: PaymentModeType.DD, value: PaymentModeType.DD },
  { label: PaymentModeType.BNTR, value: PaymentModeType.BNTR },
  { label: PaymentModeType.NET_BANKING, value: PaymentModeType.NET_BANKING },
  { label: PaymentModeType.CREDIT_CARD, value: PaymentModeType.CREDIT_CARD },
  { label: PaymentModeType.CREDIT_NOTE, value: PaymentModeType.CREDIT_NOTE },
  { label: PaymentModeType.WALLET, value: PaymentModeType.WALLET },
  { label: PaymentModeType.ONLINE, value: PaymentModeType.ONLINE },
];

const defaultPaymentDetails = [
  {
    key: PaymentFieldKeys.PAYMENT_MODE,
    label: Strings.PAYMENT_MODE,
    type: 'dropdown',
  },
  {
    key: PaymentFieldKeys.AMOUNT_PAID,
    label: Strings.AMOUNT_PAID,
    prefix: Strings.RUPEE_SIGN,
    keyboardType: InputKeyboardType.NUMBER,
  },
  {
    key: PaymentFieldKeys.PAYMENT_DATE,
    label: Strings.PAYMENT_DATE,
    type: 'date',
  },
  {
    key: PaymentFieldKeys.PAYMENT_TIME,
    label: Strings.PAYMENT_TIME,
    type: 'time',
  },
  {
    key: PaymentFieldKeys.NARRATION,
    label: Strings.NARRATION,
  },
];

const commonFields = [
  {
    key: PaymentFieldKeys.PAYMENT_REFERENCE_CODE,
    label: Strings.PAYMENT_REFERENCE_CODE,
  },
  { key: PaymentFieldKeys.BANK_NAME, label: Strings.BANK_NAME },
  {
    key: PaymentFieldKeys.BANK_ACCOUNT_NUMBER,
    label: Strings.BANK_ACCOUNT_NUMBER,
  },
];

const paymentTypeFields: Record<PaymentModeType, typeof commonFields> = {
  [PaymentModeType.CASH]: commonFields.filter(
    (field) =>
      field.key !== PaymentFieldKeys.BANK_NAME &&
      field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
  ),
  [PaymentModeType.UPI]: [
    ...commonFields.filter(
      (field) =>
        field.key !== PaymentFieldKeys.PAYMENT_REFERENCE_CODE &&
        field.key !== PaymentFieldKeys.BANK_NAME &&
        field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
    ),
    { key: PaymentFieldKeys.UPI_ID, label: Strings.UPI_ID },
    { key: PaymentFieldKeys.PAYMENT_REFERENCE_CODE, label: Strings.UTR_NO },
  ],
  [PaymentModeType.ONLINE]: commonFields,
  [PaymentModeType.WALLET]: commonFields,
  [PaymentModeType.NET_BANKING]: commonFields,
  [PaymentModeType.CREDIT_CARD]: commonFields,
  [PaymentModeType.CREDIT_NOTE]: commonFields,
  [PaymentModeType.BNTR]: commonFields,
  [PaymentModeType.CHQ]: commonFields,
  [PaymentModeType.DD]: commonFields,
};

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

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
  const workspaceId = getWorkspaceId(store.getState());

  // Refs
  const collectPaymentModalRef = useRef<CollectPaymentModalRef>(null);

  // State
  const [moreOptionsOpen, setMoreOptionsOpen] = useState<boolean>(false);
  const [pickerState, setPickerState] = useState({
    datePicker: false,
    timePicker: false,
  });
  const [mediaState, setMediaState] = useState<MediaState>({
    files: [],
    error: '',
  });
  const [mediaFileState, setMediaFileState] = useState<MediaFileState>({
    selectedFile: null,
    isParse: false,
    isParsingLoader: false,
    isMenuSelection: false,
  });
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsState>({});
  const [selectedPaymentMode, setSelectedPaymentMode] =
    useState<PaymentModeType | null>(null);
  const [paymentType, setPaymentType] = useState<string>('');
  const [uploadPaymentLoader, setUploadPaymentLoader] =
    useState<boolean>(false);
  const [createPaymentTransaction, createPaymentTransactionResponse] =
    useCreatePaymentTransactionMutation();
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  useEffect(() => {
    if (mediaFileState.selectedFile && !mediaFileState.isMenuSelection) {
      setMediaFileState((prev) => ({ ...prev, isParsingLoader: true }));
      parsePaymentFile();
    }
  }, [mediaFileState.selectedFile, mediaFileState.isMenuSelection]);

  useEffect(() => {
    if (
      createPaymentTransactionResponse.isSuccess &&
      createPaymentTransactionResponse.data
    ) {
      uploadPaymentDocuments(createPaymentTransactionResponse.data?.inviteId);
    } else if (createPaymentTransactionResponse.isError) {
      setUploadPaymentLoader(false);

      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message:
            createPaymentTransactionResponse?.error?.data?.message ||
            Strings.SOMETHING_WENT_WRONG,
          canDisplay: true,
          responseStatus: 'error',
        })
      );
    }
  }, [createPaymentTransactionResponse]);

  const uploadPaymentDocuments = async (inviteId: string) => {
    const payload = {
      workspaceId: workspaceId,
      documentType: 'payment',
      entityId: inviteId,
      mimeType: 'image/jpeg',
      subType: 'transactions',
    };
    const response = await uploadDocument(payload).unwrap();
    if (response?.presignedUrl) {
      const presignedUrl = response.presignedUrl;

      await UploadToS3(presignedUrl, {
        uri: String(mediaFileState?.selectedFile?.path),
        type: mediaFileState?.selectedFile?.mime || 'image/jpeg',
      })
        .then((res) => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
          setUploadPaymentLoader(false);
        })
        .finally(() => {
          setUploadPaymentLoader(false);
        });
    }
  };

  const parsePaymentFile = async () => {
    const file = {
      fileSource: String(mediaFileState.selectedFile?.path),
      contentType: String(mediaFileState.selectedFile?.mime) || 'image/jpeg',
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
  };

  const onSuccess = (res: any) => {
    if (res?.paymentMode) {
      const modeKey = Object.keys(PaymentModeType).find(
        (key) => key === res.paymentMode.toUpperCase()
      ) as keyof typeof PaymentModeType;
      const mode = PaymentModeType[modeKey];
      setSelectedPaymentMode(mode as PaymentModeType);
      setPaymentType(res.paymentType);

      const allFields = [
        ...defaultPaymentDetails,
        ...(paymentTypeFields[mode] || []),
      ];

      const extractedData: Record<string, string> = {};
      allFields.forEach((field) => {
        if (field.key === PaymentFieldKeys.PAYMENT_MODE) {
          extractedData[field.key] = mode;
        } else if (
          field.key === PaymentFieldKeys.AMOUNT_PAID &&
          res[field.key]
        ) {
          extractedData[field.key] = `${
            Strings.RUPEE_SIGN
          } ${formatToIndianCurrency(res[field.key])}`;
        } else if (field.key === PaymentFieldKeys.PAYMENT_DATE) {
          if (res[field.key] === 'Invalid Date') {
            extractedData[field.key] = 'N/A';
          } else {
            extractedData[field.key] = moment(res[field.key]).format(
              'DD/MM/YYYY'
            );
          }
        } else if (field.key === PaymentFieldKeys.PAYMENT_TIME) {
          extractedData[field.key] = formatTo12Hour(res[field.key]);
        } else {
          extractedData[field.key] = res[field.key] || 'N/A';
        }
      });

      setPaymentDetails(extractedData);
      setMediaFileState((prev) => ({
        ...prev,
        isParsingLoader: false,
        isParse: true,
      }));
    }
  };

  const onError = () => {
    dispatch(
      showToast({
        message: Strings.NOT_ABLE_PARSE,
        type: ErrorVariants.DANGER,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
    setMediaFileState((prev) => ({
      ...prev,
      isParsingLoader: false,
      isParse: false,
    }));
  };

  // Memoized values
  const moreOptionActionItems: MoreOptionToolTipItem[] = useMemo(
    () => [
      {
        text: 'Edit',
        onPress: () => {},
        icon: <SVGS.EditBlack />,
      },
    ],
    []
  );

  // Handlers
  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const onMenuOptionClick = useCallback(() => {
    setMoreOptionsOpen((prev) => !prev);
  }, []);

  const onDismissDateTime = useCallback(() => {
    setPickerState((prev) => ({
      ...prev,
      datePicker: false,
      timePicker: false,
    }));
  }, []);

  const handleValueChange = useCallback(
    (fieldName: string, value: PaymentDetailValue) => {
      setPaymentDetails((prev) => ({
        ...prev,
        [fieldName]: value,
      }));

      if (fieldName === PaymentFieldKeys.PAYMENT_MODE) {
        setSelectedPaymentMode(value as PaymentModeType);
      }
    },
    []
  );

  const handleUploadPic = useCallback((files: CollectMediaItem[]) => {
    if (files.length > 0) {
      setMediaState((prevState) => {
        if (prevState.files.length + files.length > 7) {
          return {
            ...prevState,
            error: Strings.MAX_FILES_ALLOWED,
          };
        }
        return {
          files: [...prevState.files, ...files],
          error: '',
        };
      });
    }

    collectPaymentModalRef.current?.closeUploadModal();
  }, []);

  const onConfirmDateTime = useCallback(
    (params: any, type: string) => {
      onDismissDateTime();
      let key = '';
      let value = '';

      if (type === 'date') {
        key = PaymentFieldKeys.PAYMENT_DATE;
        const formattedDate = new Date(params.date).toISOString();
        value = moment(formattedDate).format('DD/MM/YYYY');
      } else {
        key = PaymentFieldKeys.PAYMENT_TIME;
        const { hours, minutes } = params;
        const timeIn24Hour = `${hours}:${
          minutes < 10 ? `0${minutes}` : minutes
        }`;
        value = formatTo12Hour(timeIn24Hour);
      }

      handleValueChange(key, value);
    },
    [onDismissDateTime, handleValueChange]
  );

  // Memoized renderInputField
  const renderInputField = useCallback(
    (
      item: {
        key: string;
        label: string;
        type?: string;
        prefix?: string;
        keyboardType?: InputKeyboardType;
      },
      index: number
    ) => {
      const currentValue = paymentDetails[item.key] ?? '';

      switch (item.type) {
        case 'dropdown':
          return (
            <AnimatedPicker
              key={index}
              dataList={initialPaymentModeData}
              selectedValue={String(currentValue)}
              onValueChange={(value) => {
                handleValueChange(item.key, value);
              }}
              label={` ${item.label} `}
              containerStyle={[globalStyles.width100, globalStyles.mB24]}
              labeltextColor={colors['lightTheme'].dimGray}
              borderColor={colors['lightTheme'].dimGray}
              labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
              labelType="label"
              valueType="value"
            />
          );
        case 'date':
          return (
            <AnimatedDatePicker
              key={index}
              title={` ${item.label} `}
              dateValue={String(currentValue)}
              date={
                currentValue && currentValue !== 'N/A'
                  ? new Date(currentValue)
                  : new Date()
              }
              onDatePress={() => {
                setPickerState((prev) => ({
                  ...prev,
                  datePicker: true,
                }));
              }}
              containerStyle={[globalStyles.width100, globalStyles.mB24]}
              labeltextColor={colors['lightTheme'].dimGray}
              borderColor={colors['lightTheme'].dimGray}
              labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
              visible={pickerState.datePicker}
              onDismissSingle={onDismissDateTime}
              onConfirmSingle={(params) => onConfirmDateTime(params, 'date')}
            />
          );
        case 'time':
          return (
            <AnimatedTimePicker
              key={index}
              timeValue={String(currentValue)}
              onPress={() => {
                setPickerState((prev) => ({
                  ...prev,
                  timePicker: true,
                }));
              }}
              title={` ${item.label} `}
              containerStyle={[globalStyles.width100, globalStyles.mB24]}
              labeltextColor={colors['lightTheme'].dimGray}
              borderColor={colors['lightTheme'].dimGray}
              labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
              visible={pickerState.timePicker}
              onDismissTime={onDismissDateTime}
              onConfirmTime={(params) => onConfirmDateTime(params, 'time')}
            />
          );
        default:
          return (
            <AnimatedTextInput
              key={index}
              value={String(currentValue)}
              label={` ${item?.label} `}
              prefix={item?.prefix || undefined}
              onChangeText={(text) => handleValueChange(item.key, text)}
              textInputheight={50}
              containerStyle={[
                globalStyles.width100,
                globalStyles.height50,
                globalStyles.mB24,
              ]}
              bordercolor={colors['lightTheme'].dimGray}
              labeltextColor={colors['lightTheme'].dimGray}
              labelText={globalStyles.ttHovesMedium15.fontFamily}
              prefixTextStyle={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].textPrimary },
              ]}
              textFontStyle={globalStyles.ttHovesMedium16}
              keyboardType={item?.keyboardType || InputKeyboardType.EMAIL}
              autofocus={false}
            />
          );
      }
    },
    [
      paymentDetails,
      pickerState,
      handleValueChange,
      onDismissDateTime,
      onConfirmDateTime,
    ]
  );

  // Memoized renderPaymentFields
  const renderPaymentFields = useMemo(() => {
    const nonNarrationFields = defaultPaymentDetails.filter(
      (field) => field.key !== PaymentFieldKeys.NARRATION
    );

    const paymentModeFields = selectedPaymentMode
      ? paymentTypeFields[selectedPaymentMode] || []
      : [];

    const orderedFields = [
      ...nonNarrationFields,
      ...paymentModeFields,
      ...defaultPaymentDetails.filter(
        (field) => field.key === PaymentFieldKeys.NARRATION
      ),
    ];

    return orderedFields.map((field, index) => (
      <View key={`${field.key}-${index}`}>
        {renderInputField(field, index)}
      </View>
    ));
  }, [selectedPaymentMode, renderInputField]);

  const onViewImagePress = useCallback(() => {
    if (mediaFileState.selectedFile) {
      collectPaymentModalRef.current?.closeThreeDotModal();
      collectPaymentModalRef.current?.viewImageModal(
        mediaFileState.selectedFile
      );
    }
  }, [mediaFileState.selectedFile]);

  const onParseImagePress = () => {
    setMediaFileState((prev) => ({
      ...prev,
      isParsingLoader: true,
      isParse: false,
      isMenuSelection: false,
    }));
    parsePaymentFile();
    collectPaymentModalRef.current?.closeThreeDotModal();
  };

  const onConfirmDeletionPress = useCallback(() => {
    if (mediaFileState.selectedFile) {
      setMediaState((prevState) => ({
        ...prevState,
        files: prevState.files.filter(
          (file) => file.id !== mediaFileState.selectedFile?.id
        ),
        error: '',
      }));
      setMediaFileState((prev) => ({ ...prev, selectedFile: null }));
      collectPaymentModalRef.current?.closeDeleteActionModal();
      setTimeout(() => {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.ATTACHMENT_DELETED,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      }, 100);
    }
  }, [mediaFileState.selectedFile]);

  const createPaymentPayload = () => {
    const amountPaid = Number(
      String(paymentDetails?.amountPaid).replace(/[^0-9.]/g, '')
    );

    let paymentDate = '';
    if (paymentDetails?.paymentDate) {
      if (paymentDetails?.paymentTime && paymentDetails.paymentTime !== 'N/A') {
        paymentDate = convertToUTC(
          String(paymentDetails.paymentDate),
          String(paymentDetails.paymentTime)
        );
      } else {
        const [day, month, year] = String(paymentDetails.paymentDate).split(
          '/'
        );
        paymentDate = `${year}-${month}-${day}T00:00:00Z`;
      }
    }

    const getPaymentModeKey = (value: string) => {
      const entry = Object.entries(PaymentModeType).find(
        ([key, val]) => val === value
      );
      return entry ? entry[0] : value;
    };

    const paymentModeKey = getPaymentModeKey(
      String(paymentDetails?.paymentMode)
    );

    const payload = {
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      buyerWorkspaceId: customerInfo?.invitedWorkspaceId || '',
      inviteId: String(customerId),
      createdBy: userId,
      paymentDate: paymentDate,
      amountPaid: amountPaid,
      allocatedAmount: amountPaid,
      currencyCode: 'INR',
      paymentMode: paymentModeKey,
      bankReference: sanitizeValue(paymentDetails?.bankReference),
      paymentRefCode: sanitizeValue(paymentDetails?.paymentRefCode),
      bankName: sanitizeValue(paymentDetails?.bankName),
      bankAccountNumber: sanitizeValue(paymentDetails?.bankAccountNumber),
      upiId: sanitizeValue(paymentDetails?.upiId),
      paymentType: paymentType === 'ONLINE' ? 'ONLN' : 'OFLN',
      doctype: 'PYMNT',
    };

    return payload;
  };

  const validatePaymentPayload = (paymentDetails: PaymentDetailsState) => {
    const errors = [];
    if (!paymentDetails.paymentDate || paymentDetails.paymentDate === 'N/A') {
      errors.push(`${Strings.PAYMENT_DATE} is required`);
    }
    if (!paymentDetails.amountPaid || paymentDetails.amountPaid === 'N/A') {
      errors.push(`${Strings.AMOUNT_PAID} is required`);
    }
    if (
      !paymentDetails.paymentRefCode ||
      paymentDetails.paymentRefCode === 'N/A'
    ) {
      errors.push(
        `${
          selectedPaymentMode === Strings.UPI
            ? Strings.UTR_NO
            : Strings.PAYMENT_REFERENCE_CODE
        } is required`
      );
    }
    return errors;
  };

  const validationToast = (errors: any[]) => {
    const message = errors.join('\n');
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: message,
        canDisplay: true,
        responseStatus: 'error',
      })
    );
  };

  const onUploadPaymentPress = async () => {
    const validationErrors = validatePaymentPayload(paymentDetails);
    if (validationErrors.length) {
      validationToast(validationErrors);
      return;
    } else {
      setUploadPaymentLoader(true);
      const payload = createPaymentPayload();
      await createPaymentTransaction(payload);
    }
  };

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.justifyContentSpcbtwn,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      {/* Header Section */}
      <TopHeader
        headerText={Strings.COLLECT_PAYMENT}
        onCrossPress={onBackPress}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
        onMenuOptionClick={onMenuOptionClick}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      {/* Main Content */}
      <ScrollView
        contentContainerStyle={[
          globalStyles.pT16,
          globalStyles.pH16,
          globalStyles.pB80,
        ]}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.flex1]}
      >
        {/* Upload Receipt Section */}
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {Strings.UPLOAD_PAYMENT_RECEIPT}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mT4,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.UPLOAD_PAYMENT_REQUEST}
          </Text>

          <View
            style={[
              globalStyles.mT24,
              globalStyles.borderRd12,
              globalStyles.p16,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                globalStyles.borderWidth1,
                globalStyles.borderRd4,
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.pV8,
                {
                  borderColor: colors['lightTheme'].ashGray,
                  borderStyle: 'dashed',
                },
              ]}
              onPress={() => collectPaymentModalRef.current?.uploadFilesModal()}
            >
              <SVGS.UploadFile />
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  globalStyles.mL4,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {Strings.UPLOAD}
              </Text>
            </TouchableOpacity>

            {mediaState.error && (
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  globalStyles.mT6,
                  { color: colors['lightTheme'].red70Opacity },
                ]}
              >
                {mediaState.error}
              </Text>
            )}
            {mediaState.files?.map((item, index) => (
              <View key={index}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    mediaFileState.selectedFile?.id === item?.id
                      ? globalStyles.borderWidth2
                      : globalStyles.borderWidth1,
                    globalStyles.borderRd4,
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.pL8,
                    globalStyles.pR6,
                    globalStyles.pV6,
                    globalStyles.mT12,
                    {
                      borderColor:
                        mediaFileState.selectedFile?.id === item?.id
                          ? colors['lightTheme'].brandiesBlue
                          : colors['lightTheme'].mistGray,
                    },
                  ]}
                  onPress={() => {
                    setMediaFileState((prev) => ({
                      ...prev,
                      selectedFile: item,
                      isParse: false,
                      isMenuSelection: false,
                    }));
                  }}
                >
                  <View style={[globalStyles.flexRowAlCenter]}>
                    {mediaFileState.selectedFile?.id === item?.id &&
                    mediaFileState.isParse ? (
                      <Icon
                        type={'ionicon'}
                        name={'checkmark-circle'}
                        size={16}
                        color={colors['lightTheme'].checkGreen}
                      />
                    ) : (
                      <SVGS.ImageFrame />
                    )}

                    <Text
                      style={[
                        globalStyles.ttHovesRegular12,
                        globalStyles.mL4,
                        {
                          color: colors['lightTheme'].jetBlack,
                          maxWidth: ACTUAL_WIDTH * 0.5,
                        },
                      ]}
                    >
                      {item?.path?.split('/').pop() || ''}
                    </Text>
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    hitSlop={globalStyles.hitSlopStyle}
                    onPress={() => {
                      setMediaFileState((prev) => ({
                        ...prev,
                        selectedFile: item,
                        isParse: false,
                        isMenuSelection: true,
                      }));
                      collectPaymentModalRef.current?.filesThreeDotModal();
                    }}
                  >
                    <SVGS.MenuList />
                  </TouchableOpacity>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Payment Details Section */}
        <View style={[globalStyles.mT24]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {Strings.PAYMENT_DETAILS}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mT4,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.PRE_POPULATED_IMAGE_INFO}
          </Text>

          <View
            style={[
              globalStyles.mT16,
              globalStyles.pH16,
              mediaFileState.isParsingLoader
                ? globalStyles.pT14
                : globalStyles.pT10,
              globalStyles.borderRd12,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            {mediaFileState.isParsingLoader
              ? Array(5)
                  .fill(0)
                  .map((_, index) => (
                    <ShimmerView
                      key={index}
                      height={ACTUAL_HEIGHT * 0.07}
                      width={ACTUAL_WIDTH * 0.84}
                      visible={false}
                      shimmerStyle={[globalStyles.borderRd8, globalStyles.mB14]}
                    />
                  ))
              : renderPaymentFields}
          </View>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onUploadPaymentPress}
          text={Strings.UPLOAD_PAYMENT}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={false}
          isLoading={uploadPaymentLoader}
        />
      </View>

      {/* Modals */}
      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
        top={50}
      />
      <CollectPaymentModalGroup
        ref={collectPaymentModalRef}
        handleUploadPic={handleUploadPic}
        onViewImagePress={onViewImagePress}
        onParseImagePress={onParseImagePress}
        onConfirmDeletion={onConfirmDeletionPress}
      />
    </ScreenWrapper>
  );
};

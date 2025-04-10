import React, { FC, useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  colors,
  Divider,
  Strings,
  TopHeader,
  MediaState,
  ACTUAL_WIDTH,
  globalStyles,
  ScreenWrapper,
  GradientButton,
  formatTo12Hour,
  MediaFileState,
  PaymentModeType,
  CollectMediaItem,
  PaymentFieldKeys,
  PaymentDataState,
  useUploadPayment,
  PaymentDetailValue,
  PaymentDetailsState,
  UploadReceiptSection,
  usePaymentFileParser,
  PaymentDetailsSection,
  CollectPaymentModalRef,
  CollectPaymentModalGroup,
  SellerActionStackNavProps,
  ZONOAPPROUTES,
  InvoiceSelectionSection,
} from '@zonofi/zono-app';
import {
  store,
  dispatch,
  showToast,
  ErrorVariants,
  ChannelDetails,
  getCurrentChannel,
  updateAllSelectedItem,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useFocusEffect } from '@react-navigation/native';

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const {
    paymentData = {},
    mediaData = [],
    invocieData = [],
    isEditMode = false,
  } = route?.params || {};

  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const { channelName } = channel;

  // Refs
  const collectPaymentModalRef = useRef<CollectPaymentModalRef>(null);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  // State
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
  const [paymentState, setPaymentState] = useState<PaymentDataState>({
    selectedPaymentMode: null,
    paymentType: '',
    uploadPaymentLoader: false,
  });

  const { parsePaymentFile } = usePaymentFileParser({
    mediaFileState,
    setPaymentState,
    setPaymentDetails,
    setMediaFileState,
  });

  const { onUploadPaymentPress } = useUploadPayment({
    mediaState,
    paymentDetails,
    paymentState,
    mediaFileState,
    setPaymentState,
  });

  useEffect(() => {
    if (isEditMode) {
      if (Object.keys(paymentData || {}).length > 0) {
        const formattedPaymentData = {
          ...paymentData,
          paymentDate: paymentData.paymentDate || moment().format('DD/MM/YYYY'),
          paymentTime:
            paymentData.paymentTime || formatTo12Hour(moment().format('HH:mm')),
        };

        setPaymentState((prev) => ({
          ...prev,
          selectedPaymentMode: paymentData?.paymentMode as PaymentModeType,
        }));
        setPaymentDetails(formattedPaymentData as PaymentDetailsState);
      }

      if (mediaData && mediaData.length > 0) {
        setMediaState({
          files: mediaData,
          error: '',
        });
      }

      if (invocieData && invocieData.length > 0) {
        dispatch(updateAllSelectedItem(invocieData));
      }
    }
  }, [isEditMode, paymentData, mediaData, invocieData]);

  useEffect(() => {
    const parseFile = async () => {
      if (mediaFileState.selectedFile && !mediaFileState.isMenuSelection) {
        setMediaFileState((prev) => ({ ...prev, isParsingLoader: true }));
        await parsePaymentFile();
      }
    };

    parseFile();
  }, [mediaFileState.selectedFile, mediaFileState.isMenuSelection]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updateAllSelectedItem({}));
      };
    }, [])
  );

  const onBackPress = () => {
    if (isEditMode) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    }
    navigation.canGoBack() && navigation.goBack();
  };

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
        setPaymentState((prev) => ({
          ...prev,
          selectedPaymentMode: value as PaymentModeType,
        }));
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

  const onViewImagePress = useCallback(() => {
    if (mediaFileState.selectedFile) {
      collectPaymentModalRef.current?.closeThreeDotModal();
      collectPaymentModalRef.current?.viewImageModal(
        mediaFileState.selectedFile
      );
    }
  }, [mediaFileState.selectedFile]);

  const onParseImagePress = async () => {
    setMediaFileState((prev) => ({
      ...prev,
      isParsingLoader: true,
      isParse: false,
      isMenuSelection: false,
    }));
    await parsePaymentFile();
    collectPaymentModalRef.current?.closeThreeDotModal();
  };

  const onConfirmImageDeletion = useCallback(() => {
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

  const onSelectInvoicesPress = () => {
    navigation.navigate(ZONOAPPROUTES.PENDING_INVOICES_SCREEN);
  };

  const onSelectMediaPress = useCallback((item: CollectMediaItem) => {
    const newFile = { ...item, id: Date.now() };
    setMediaFileState((prev) => ({
      ...prev,
      selectedFile: newFile,
      isParse: false,
      isMenuSelection: false,
    }));
  }, []);

  const onMediaThreeDotPress = useCallback((item: CollectMediaItem) => {
    setMediaFileState((prev) => ({
      ...prev,
      selectedFile: item,
      isParse: false,
      isMenuSelection: true,
    }));
    collectPaymentModalRef.current?.filesThreeDotModal();
  }, []);

  const onSavePress = () => {};

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.justifyContentSpcbtwn,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={isEditMode ? 'Edit Payment' : Strings.COLLECT_PAYMENT}
        onCrossPress={onBackPress}
        subHeaderText={channelName}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      {/* Main Content  */}
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        contentContainerStyle={[globalStyles.pT16, globalStyles.pH16]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        extraScrollHeight={250}
        enableAutomaticScroll={true}
      >
        {/* Upload Receipt Section */}
        <UploadReceiptSection
          mediaState={mediaState}
          mediaFileState={mediaFileState}
          collectPaymentModalRef={collectPaymentModalRef}
          onSelectMediaPress={onSelectMediaPress}
          onMediaThreeDotPress={onMediaThreeDotPress}
        />
        <View style={[globalStyles.pB100]}>
          {/* Payment Details Section */}
          <PaymentDetailsSection
            isParsingLoader={mediaFileState.isParsingLoader}
            paymentDetails={paymentDetails}
            paymentState={paymentState}
            showDatePicker={pickerState.datePicker}
            showTimePicker={pickerState.timePicker}
            onDatePress={() => {
              setPickerState((prev) => ({
                ...prev,
                datePicker: true,
              }));
            }}
            onTimePress={() => {
              setPickerState((prev) => ({
                ...prev,
                timePicker: true,
              }));
            }}
            handleValueChange={handleValueChange}
            onDismissDateTime={onDismissDateTime}
            onConfirmDateTime={onConfirmDateTime}
          />

          <InvoiceSelectionSection onPress={onSelectInvoicesPress} />
        </View>
      </KeyboardAwareScrollView>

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
          onPress={isEditMode ? onSavePress : onUploadPaymentPress}
          text={isEditMode ? Strings.SAVE : Strings.UPLOAD_PAYMENT}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={
            !paymentDetails?.amountPaid ||
            !paymentDetails?.paymentDate ||
            !paymentDetails?.paymentMode ||
            !paymentDetails?.paymentRefCode
          }
          isLoading={paymentState.uploadPaymentLoader}
        />
      </View>

      {/* Modals */}
      <CollectPaymentModalGroup
        ref={collectPaymentModalRef}
        handleUploadPic={handleUploadPic}
        onViewImagePress={onViewImagePress}
        onParseImagePress={onParseImagePress}
        onConfirmDeletion={onConfirmImageDeletion}
      />
    </ScreenWrapper>
  );
};

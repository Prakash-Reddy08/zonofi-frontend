import React, { FC, useEffect, useRef, useState } from 'react';
import { BackHandler, View, Keyboard } from 'react-native';
import {
  colors,
  Divider,
  Strings,
  TopHeader,
  MediaState,
  ACTUAL_WIDTH,
  globalStyles,
  ScreenWrapper,
  ZONOAPPROUTES,
  GradientButton,
  MediaFileState,
  PaymentModeType,
  PaymentDataState,
  useUploadPayment,
  PaymentDetailsState,
  UploadReceiptSection,
  usePaymentFileParser,
  PaymentDetailsSection,
  CollectPaymentModalRef,
  InvoiceSelectionSection,
  CollectPaymentModalGroup,
  SellerActionStackNavProps,
  useCollectPaymentCallabcks,
  isUploadButtonDisabled,
} from '@zonofi/zono-app';
import {
  store,
  dispatch,
  ChannelDetails,
  getCurrentChannel,
  updateAllSelectedItem,
} from '@zonofi/seller-rtk-store';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { isIos } from '@zonofi/common';

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const {
    paymentData = {},
    mediaData = [],
    invoiceData = [],
    isEditMode = false,
    paymentId = '',
    customerId = '',
  } = route?.params || {};

  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const { channelName = '' } = channel || {};

  // Refs
  const collectPaymentModalRef = useRef<CollectPaymentModalRef>(null);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const isInitializedRef = useRef(false);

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
    parseId: '',
  });
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsState>({});
  const [paymentState, setPaymentState] = useState<PaymentDataState>({
    selectedPaymentMode: null,
    paymentType: '',
    uploadPaymentLoader: false,
  });
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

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
    setPaymentState,
    isEdit: isEditMode,
    paymentId: paymentId,
    customer_Id: customerId,
  });

  const {
    onDismissDateTime,
    handleValueChange,
    handleUploadPic,
    onConfirmDateTime,
    onViewImagePress,
    onParseImagePress,
    onConfirmImageDeletion,
    onSelectMediaPress,
    onMediaThreeDotPress,
  } = useCollectPaymentCallabcks({
    paymentDetails,
    setPickerState,
    setPaymentDetails,
    setPaymentState,
    setMediaFileState,
    setMediaState,
    collectPaymentModalRef,
    mediaFileState,
    parsePaymentFile,
    payment_Id: paymentId,
  });

  useEffect(() => {
    if (!isEditMode) return;
    if (isInitializedRef.current) return;

    if (Object.keys(paymentData || {}).length > 0) {
      const formattedPaymentData = {
        ...paymentData,
        paymentDate: paymentData.paymentDate || '',
        paymentTime: paymentData.paymentTime || '',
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
    if (invoiceData && invoiceData.length > 0) {
      dispatch(updateAllSelectedItem(invoiceData));
    }
    isInitializedRef.current = true;
  }, [isEditMode, paymentData, mediaData, invoiceData]);

  useEffect(() => {
    const parseFile = async () => {
      if (mediaFileState.selectedFile && !mediaFileState.isMenuSelection) {
        setMediaFileState((prev) => ({ ...prev, isParsingLoader: true }));
        await parsePaymentFile();
      }
    };

    parseFile();
  }, [mediaFileState.selectedFile, mediaFileState.isMenuSelection]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress,
    );

    return () => backHandler.remove();
  }, []);

  const onBackPress = () => {
    dispatch(updateAllSelectedItem({}));
    if (isEditMode) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PAYMENT_DETAILS_SCREEN,
        params: {
          id: paymentId,
        },
      });
      return true;
    } else {
      if (navigation.canGoBack()) {
        navigation.goBack();
        return true;
      }
    }
  };

  const onSelectInvoicesPress = () => {
    navigation.navigate(ZONOAPPROUTES.PENDING_INVOICES_SCREEN, {
      isEdit: isEditMode,
      paymentId: paymentId,
      customerId: customerId,
    });
  };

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
        extraScrollHeight={isKeyboardVisible ? 250 : 0}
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
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onUploadPaymentPress}
          text={isEditMode ? Strings.SAVE : Strings.UPLOAD_PAYMENT}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isUploadButtonDisabled(
            paymentDetails,
            paymentDetails?.paymentMode as PaymentModeType,
          )}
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

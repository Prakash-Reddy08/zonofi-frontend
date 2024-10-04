import React, { FC, useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { getCurrentChannel, store } from '@zonofi/seller-rtk-store';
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
  PaymentMode,
  InputKeyboardType,
  valueRequired,
  onlyDigits,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { isNull } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { SellerActionStackNavProps } from '../../../navigation';
import Icon from 'react-native-easy-icon';

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const { fileSource, contentType } = route?.params;

  const paymentModeList = [
    { id: 1, name: Strings.CASH },
    { id: 2, name: Strings.CHEQUE },
    { id: 3, name: Strings.UPI },
  ];

  const channel = getCurrentChannel(store.getState());
  const editPaymentDataModalRef = useRef<BottomSheetModal>(null);

  const [selectedPaymentMode, setSelectedPaymentMode] =
    useState<PaymentMode>('UPI');
  const [uploadedFiles, setUploadedFiles] = useState<UploadFile | null>(null);
  const [parsedData, setParsedData] = useState<any[]>([]);
  const [errors, setErrors] = useState({
    amountReceived: false,
    bankTransId: false,
    upiId: false,
    upiTransId: false,
    billNumber: false,
    chequeNumber: false,
    bankName: false,
  });

  const onBackdropPress = () => {
    editPaymentDataModalRef.current?.close();
  };

  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  useEffect(() => {
    if (fileSource && contentType) {
      setUploadedFiles({
        path: fileSource,
        type: contentType,
      });
    }
  }, [fileSource, contentType]);

  //common payment details
  const commonPaymentDetails = [
    { label: Strings.PAYMENT_MODE, value: selectedPaymentMode },
    { label: Strings.DATE, value: '12/08/2024' },
    {
      label: Strings.AMOUNT_RECEIVED,
      value: formatToIndianCurrency('8895'),
      field: Strings.AMOUNT_RECEIVE_FEILD,
      keyboardType: InputKeyboardType.PHONE,
      validationRules: [valueRequired],
      prefix: Strings.RUPEE_SIGN,
    },
  ];

  //upi details
  const upiPaymentDetails = [
    {
      label: Strings.BANK_TRANS_ID,
      value: '43985374985738944',
      field: Strings.BANK_TRANS_FEILD,
      keyboardType: InputKeyboardType.TEXT,
      validationRules: [valueRequired],
    },
    {
      label: Strings.UPI_ID,
      value: '3287498243',
      field: Strings.UPI_ID_FEILD,
      keyboardType: InputKeyboardType.TEXT,
      validationRules: [valueRequired],
    },
    {
      label: Strings.UPI_TRANS_ID,
      value: 'wjhfiy78349394824398uriewr',
      field: Strings.UPI_TRANS_FEILD,
      keyboardType: InputKeyboardType.TEXT,
      validationRules: [valueRequired],
    },
  ];

  //cash details
  const cashPaymentDetails = [
    {
      label: Strings.BILL_NUMBER,
      value: '441',
      field: Strings.BILL_NUM_FEILD,
      keyboardType: InputKeyboardType.TEXT,
      validationRules: [valueRequired],
    },
  ];

  //cheque details
  const chequePaymentDetails = [
    {
      label: Strings.CHEQUE_NUMBER,
      value: '1001',
      field: Strings.CHEQUE_NUM_FEILD,
      keyboardType: InputKeyboardType.PHONE,
      validationRules: [valueRequired, onlyDigits],
    },
    {
      label: Strings.BANK_NAME,
      value: 'Kotak Mahindra Bank',
      field: Strings.BANK_NAME_FEILD,
      keyboardType: InputKeyboardType.TEXT,
      validationRules: [valueRequired],
    },
  ];

  const getParsedPaymentDetails = (paymentMode: PaymentMode) => {
    const modeSpecificDetails = {
      Cash: cashPaymentDetails,
      Cheque: chequePaymentDetails,
      UPI: upiPaymentDetails,
    };

    return [
      ...commonPaymentDetails,
      ...(modeSpecificDetails[paymentMode] || upiPaymentDetails),
    ];
  };

  useEffect(() => {
    const parsedData = getParsedPaymentDetails(selectedPaymentMode);
    setParsedData(parsedData);
  }, [selectedPaymentMode]);

  const onSelectedPaymentMode = (item: PaymentMode) => {
    setSelectedPaymentMode(item);
  };

  const documentActions = [
    {
      icon: <SVGS.FirmEdit />,
      label: Strings.EDIT,
      onPress: () => editPaymentDataModalRef.current?.present(),
      style: [globalStyles.mT4, globalStyles.mB20],
      textStyle: [globalStyles.mL2],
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
      onPress: () => {},
      style: [globalStyles.mL4],
      textStyle: [globalStyles.mL6],
    },
  ];

  const onValidateError = (isValid: boolean, key: string) => {
    setErrors((prev) => ({
      ...prev,
      [key]: !isValid,
    }));
  };

  const onSendConfirmation = () => {
    navigation.navigate(ZONOAPPROUTES.PAYMENT_CONFIRMATION_SCREEN, {
      amount: formatToIndianCurrency('8895'),
      type: selectedPaymentMode,
    });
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

      <ScrollView
        contentContainerStyle={[globalStyles.m16]}
        showsVerticalScrollIndicator={false}
      >
        <PaymentDocumentView
          uploadedFiles={uploadedFiles}
          onRemoveFile={() => setUploadedFiles(null)}
        />

        <ParsedDataView parsedData={parsedData} docActions={documentActions} />
      </ScrollView>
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
          disabled={isNull(uploadedFiles)}
        />
      </View>
      <EditPaymentDataModal
        ref={editPaymentDataModalRef}
        onBackdropPress={onBackdropPress}
        onLeftTextPress={onBackdropPress}
        paymentEditableData={parsedData}
        paymentModeList={paymentModeList}
        onSave={() => {}}
        selectedPaymentMode={selectedPaymentMode}
        //@ts-ignore
        onSelectedPaymentMode={onSelectedPaymentMode}
        errors={errors}
        onValidateError={onValidateError}
      />
    </View>
  );
};

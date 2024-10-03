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
} from '@zonofi/zono-app';
import { isNull } from 'lodash';
import { SellerActionStackNavProps } from '../../../navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const { fileSource, contentType } = route?.params;

  const paymentModeList = [
    { id: 1, name: 'Cash' },
    { id: 2, name: 'Cheque' },
    { id: 3, name: 'UPI' },
  ];

  const channel = getCurrentChannel(store.getState());

  const editPaymentDataModalRef = useRef<BottomSheetModal>(null);

  const [selectedPaymentMode, setSelectedPaymentMode] =
    useState<PaymentMode>('UPI');
  const [uploadedFiles, setUploadedFiles] = useState<UploadFile | null>(null);
  const [parsedData, setParsedData] = useState<any[]>([]);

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

  const commonPaymentDetails = [
    { label: 'Payment Mode', value: selectedPaymentMode },
    { label: 'Date', value: '12/08/2024' },
    {
      label: 'Amount Received',
      value: formatToIndianCurrency('8895'),
    },
  ];

  const upiPaymentDetails = [
    { label: 'Bank Transaction ID', value: '43985374985738944' },
    { label: 'UPI ID', value: '3287498243' },
    { label: 'UPI Transaction ID', value: 'wjhfiy78349394824398uriewr' },
  ];

  const cashPaymentDetails = [{ label: 'Bill Number', value: '441' }];

  const chequePaymentDetails = [
    { label: 'Cheque Number', value: '1001' },
    { label: 'Bank Name', value: 'Kotak Mahindra Bank' },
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
      label: 'Edit',
      onPress: () => editPaymentDataModalRef.current?.present(),
      style: [globalStyles.mT4, globalStyles.mB20],
    },
    {
      icon: <SVGS.FirmEdit />,
      label: 'Rephrase the image',
      onPress: () => {},
      style: [],
    },
  ];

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
          onPress={() => {}}
          text={'Send for Confirmation'}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isNull(uploadedFiles)}
        />
      </View>
      <EditPaymentDataModal
        ref={editPaymentDataModalRef}
        onBackdropPress={onBackdropPress}
        onLeftTextPress={onBackdropPress}
        editableData={parsedData}
        paymentModeList={paymentModeList}
        onSave={() => {}}
        selectedPaymentMode={selectedPaymentMode}
        //@ts-ignore
        onSelectedPaymentMode={onSelectedPaymentMode}
      />
    </View>
  );
};

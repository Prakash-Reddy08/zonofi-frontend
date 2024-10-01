import { FC, useEffect, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { getCurrentChannel, store } from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  DocumentView,
  ACTUAL_HEIGHT,
  UploadFile,
  formatToIndianCurrency,
  SVGS,
  GradientButton,
} from '@zonofi/zono-app';
import { SellerActionStackNavProps } from '../../../navigation';
import { isNull } from 'lodash';

type PaymentMode = 'Cash' | 'Cheque' | 'UPI';

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const { fileSource, contentType } = route?.params;

  const paymentMode: PaymentMode = 'UPI';

  const channel = getCurrentChannel(store.getState());
  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const [uploadedFiles, setUploadedFiles] = useState<UploadFile | null>(null);

  useEffect(() => {
    if (fileSource && contentType) {
      setUploadedFiles({
        path: fileSource,
        type: contentType,
      });
    }
  }, [fileSource, contentType]);

  const commonPaymentDetails = [
    { label: 'Payment Mode', value: paymentMode },
    { label: 'Date', value: '12/08/2024' },
    {
      label: 'Amount Received',
      value: `${Strings.RUPEE_SIGN}${formatToIndianCurrency('8895')}`,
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

  const parsedData = getParsedPaymentDetails(paymentMode);

  const docActions = [
    {
      icon: <SVGS.FirmEdit />,
      label: 'Edit',
      onPress: () => {},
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
        {/* View 1 */}
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mT8,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {'PAYMENT DOCUMENT'}
        </Text>
        {uploadedFiles && (
          <View
            style={[
              globalStyles.p16,
              globalStyles.borderRd12,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <View style={[globalStyles.alignSelfFlexStart]}>
              <DocumentView
                item={uploadedFiles}
                onCrossPress={() => setUploadedFiles(null)}
                needViewComponent={false}
                imageWidth={ACTUAL_WIDTH * 0.4}
                imageHeight={ACTUAL_HEIGHT * 0.165}
                resizeMode="cover"
              />
            </View>
          </View>
        )}

        {/* View 2 */}
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mT24,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {'PARSED DATA FROM IMAGE'}
        </Text>

        <View
          style={[
            globalStyles.p16,
            globalStyles.borderRd12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {parsedData?.map((item, index) => {
            return (
              <View key={index}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {item.label}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mB16,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {item.value}
                </Text>
              </View>
            );
          })}

          {/* View 3 */}
          {parsedData?.length > 0 && (
            <View>
              {docActions?.map((item, index) => {
                return (
                  <View key={index}>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      style={[globalStyles.flexRowAlCenter, ...item.style]}
                      onPress={item.onPress}
                    >
                      {item?.icon}
                      <Text
                        style={[
                          globalStyles.ttHovesMedium16,
                          { color: colors['lightTheme'].brandiesBlue },
                        ]}
                      >
                        {item?.label}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          )}
        </View>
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
    </View>
  );
};

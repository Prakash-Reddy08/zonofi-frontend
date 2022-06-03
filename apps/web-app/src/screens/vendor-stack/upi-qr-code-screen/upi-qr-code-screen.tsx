import {
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  SvgAsset,
  SVGS,
} from '@zonofi/design-system';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Config from 'react-native-config';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import CountDown from 'react-native-countdown-component';
import {
  getConfigValue,
  PaymentRequestStatusEnum,
  Strings,
  UrlParamKeys,
  usePaymentVerificationTimer,
  WEBROUTES,
} from '@zonofi/helpers';
import {
  getCustomerInvite,
  getPayentDetails,
  getQRCodeBase64,
  store,
  useCreatePaymentMutation,
  useCreatePaymentWithOutTokenMutation,
} from '@zonofi/store';
import { UpiQrCodeVerificationCountdown } from '@zonofi/vendor-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface UpiQRCodeScreenProps {}

const TEN_SECONDS = 10000;

export const UpiQRCodeScreen: React.FC<UpiQRCodeScreenProps> = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const paymentRequestId = searchParams.get(UrlParamKeys.PAYMENT_REQUEST_ID);
  const paymentDetails = getPayentDetails(store.getState());
  const FIVE_MINUTES = 300;
  const qrImage = getQRCodeBase64(store.getState());
  console.log(qrImage, 'QR');
  //   const [createPayment, createPaymentResponse] = useCreatePaymentWithOutTokenMutation();
  const customerInviteData = getCustomerInvite(store.getState());
  const paymentData = getPayentDetails(store.getState());

  const svgList = [
    SVGS.GooglePay,
    SVGS.PhonePeLogo,
    SVGS.PaytmLogo,
    SVGS.BhimUpi,
  ];

  return (
    <LinearBackgroundWrapper
      style={{ height: '100%', alignItems: 'center', flex: 1 }}
    >
      <Text style={styles.paymentProcessing}>
        {Strings.PLEASE_WAIT_PAYMENT_PROCESSING}
      </Text>

      <img src={qrImage} />
      <UpiQrCodeVerificationCountdown
        navigate={(status) => {
          switch (status) {
            case PaymentRequestStatusEnum.SUCCESS:
              navigate(
                `${WEBROUTES.PAYMENT_SUCCESS_SCREEN}?${UrlParamKeys.ORDER_ID}=${paymentRequestId}`
              );
              break;
            case PaymentRequestStatusEnum.FAILED:
              navigate(WEBROUTES.UPI_PAYMENT_OPTIONS_SCREEN);
              break;
            default:
              break;
          }
        }}
        paymentRequestId={paymentRequestId ? paymentRequestId : ''}
        time={FIVE_MINUTES}
      />
      <Text style={styles.expireText}>{Strings.QR_CODE_WILL_EXPIRE}</Text>
      <View>
        <Text style={styles.scanQR}>{Strings.SCAN_QR_HURRY}</Text>
        <View style={styles.svgs}>
          {svgList.map((SVG) => (
            <View style={styles.svgContainer}>
              {<SvgAsset SVGComponent={SVG} height={35} width={35} />}
            </View>
          ))}
        </View>
      </View>
      <TouchableOpacity style={styles.cancelTouchable}>
        <Text style={styles.cancel}>{Strings.CANCEL_PAYMENT}</Text>
      </TouchableOpacity>
      {/* </View> */}
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
  digitTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontSize: 30,
  },
  seperatorStyle: { backgroundColor: 'white', marginTop: -4, marginLeft: -4 },
  expireText: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 8,
  },
  cancel: {
    fontSize: 16,
    ...fontConfig.default.circularStdMedium,
    color: colors.zonoGreen.color,
  },
  paymentProcessing: {
    color: colors.zonoWhite.color,
    ...fontConfig.default.circularStdBold,
    fontSize: 18,
    textAlign: 'center',
    paddingHorizontal: wp(10),
    marginBottom: hp(5),
  },
  scanQR: {
    color: colors.zonoWhite.color,
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: wp(5),
    paddingTop: hp(5),
  },
  svgs: {
    flexDirection: 'row',
    marginTop: hp(5),
    alignSelf: 'center',
  },
  svgContainer: { paddingHorizontal: wp(5) },
  cancelTouchable: { marginTop: hp(5), marginBottom: hp(2) },
  container: { alignItems: 'center' },
  image: {},
});

import React, { useEffect, useRef, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import {
  useCreatePaymentMutation,
  getCustomerInvite,
  store,
  getPaymentDetails,
  useCreatePaymentWithOutTokenMutation,
  addQRImage,
  useLazyGetUPIIdQuery,
  getPaymentState,
  showToast,
} from '@zonofi/store';
import _ from 'lodash';
import {
  GradientText,
  fontConfig,
  colors,
  ZCard,
  SVGS,
  LoadingComponent,
  SvgAsset,
  FloatingLabelInput,
  Button,
  ButtonVariants,
  ArrowOptionButton,
} from '@zonofi/design-system';
import {
  Strings,
  isWeb,
  PaymentErrorBottomSheetModalRef,
  UPIValidate,
  valueRequired,
  WEBROUTES,
  UrlParamKeys,
  TxnStatus,
  PaymentMode,
  PaymentProvider,
  ErrorVariants,
} from '@zonofi/helpers';
import RNPgReactNativeSdk from 'react-native-pg-react-native-sdk';
import {
  CreatePaymentResponse,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { UpiOptions, UpiOptionsWeb } from '@zonofi/vendor-stack';

/* eslint-disable-next-line */
export interface PaymentOptionsProps {
  navigateToPaymentSuccessScreen?: (orderId: string) => void;
  navigate?: (route: string) => void;
}

export interface UPI {
  displayName: string;
  icon: string;
  id: string;
}

export const PaymentOptions: React.FC<PaymentOptionsProps> = ({
  navigateToPaymentSuccessScreen,
  navigate,
}) => {
  const [upiData, setupiData] = useState<[UPI[]]>([[]]);
  const [createPayment, createPaymentResponse] = useCreatePaymentMutation();
  const customerInviteData = getCustomerInvite(store.getState());
  const [
    getWorkSpaceData,
    workSpaceDetails,
  ] = useLazyGetWorkSpaceDetailsByIdQuery();
  const [getUpiId, upiIdresponse] = useLazyGetUPIIdQuery();
  const dispatch = useDispatch();
  const [
    createPaymentWithoutToken,
    createPaymentWithoutTokenResponse,
  ] = useCreatePaymentWithOutTokenMutation();

  const [isVisible, setIsVisible] = useState(false);
  const [appPaymentState, setAppPaymentState] = useState({
    appId: '',
    mode: '',
    orderId: '',
    paymentMode: '',
  });
  interface PaymentResponse {
    paymentMode: string;
    orderId: string;
    txTime: string;
    referenceId: string;
    type: string;
    txMsg: string;
    signature: string;
    orderAmount: string;
    txStatus: string;
  }

  useEffect(() => {
    if (customerInviteData.seller?.workspaceId) {
      getWorkSpaceData(customerInviteData.seller.workspaceId);
    }
  }, [customerInviteData.seller?.workspaceId]);

  const paymentData = useSelector((state) =>
    getPaymentDetails(store.getState())
  );


  // TODO: THIS WILL REMOVE LATER - ONCE WE VALIDATE THE NATIVE FLOW
  const responseHandler = (result: any) => {
    const paymentResponse: PaymentResponse = JSON.parse(result);
    if (paymentResponse?.txStatus !== TxnStatus.SUCCESS) {
      setIsVisible(false);
    } else {
      navigateToPaymentSuccessScreen && navigateToPaymentSuccessScreen(paymentResponse.orderId);
    }
  };

  useEffect(() => {
    if (
      createPaymentResponse.isSuccess &&
      !_.isUndefined(createPaymentResponse?.data)
    ) {
      setAppPaymentState((appPaymentState) => ({
        ...appPaymentState,
        orderId: createPaymentResponse.data.order.id,
      }));
      _startPayment(
        createPaymentResponse?.data,
        appPaymentState.mode,
        appPaymentState.appId,
        'TEST',
        responseHandler
      );
    }
  }, [createPaymentResponse]);

  const _startPayment = (
    paymentResponse: CreatePaymentResponse,
    mode: string,
    appId: string,
    env: string,
    responseHandler: any
  ) => {
    const checkout = new Map<string, string>();
    checkout.set('orderId', paymentResponse.order.id);
    checkout.set('orderAmount', paymentResponse.order.amount.toString());
    checkout.set('appId', paymentResponse.appId);
    checkout.set('tokenData', paymentResponse.cfToken);
    checkout.set('orderCurrency', paymentResponse.order.currency);
    checkout.set('orderNote', paymentResponse.order.note);
    checkout.set('customerName', paymentResponse.customer.name);
    checkout.set('customerPhone', paymentResponse.customer.phone);
    checkout.set('customerEmail', paymentResponse.customer.email);
    checkout.set('notifyUrl', paymentResponse.notifyUrl);
    checkout.set('hideOrderId', 'true');

    if (mode === 'UPI') {
      if (appPaymentState.appId != null) {
        checkout.set('appName', appPaymentState.appId);
      }
      RNPgReactNativeSdk.startPaymentUPI(checkout, env, responseHandler);
    } else {
      checkout.set('paymentModes', appPaymentState.paymentMode);
      RNPgReactNativeSdk.startPaymentWEB(checkout, env, responseHandler);
    }
  };
  const _startCheckOut = (mode: string, upiId?: string) => {
    setIsVisible(true);
    setAppPaymentState((appPaymentState) => ({
      ...appPaymentState,
      appId: upiId ? upiId : appPaymentState.appId,
      mode: mode,
    }));
    if (customerInviteData && customerInviteData?.buyer) {
      createPayment({
        sellerWorkspaceId: customerInviteData?.seller?.workspaceId,
        inviteId: customerInviteData?.inviteId,
        amountPaid: paymentData?.amountToPay,
        currencyCode: 'INR',
        paymentProvider: PaymentProvider.CASHFREE,
      });
    }
  };

  const InitiatePayment = (mode: PaymentMode) => {
    setAppPaymentState((appPaymentState) => ({
      ...appPaymentState,
      mode: mode,
    }));
    const data = getPaymentState(store.getState())?.paymentDetails;
    if (customerInviteData?.seller?.workspaceId) {
      createPaymentWithoutToken({
        CreatePaymentRequest: {
          sellerWorkspaceId: customerInviteData?.seller?.workspaceId,
          inviteId: customerInviteData?.inviteId,
          amountPaid: data?.amountToPay,
          currencyCode: 'INR',
          paymentProvider : PaymentProvider.CASHFREE
        },
      });
    }
  };
  useEffect(() => {
    RNPgReactNativeSdk.getUPIApps()
      .then((result) => {
        const upiAppsData = JSON.parse(result);
        const upi: [UPI[]] = [[]];
        let upiArray: UPI[] = [];
        upiAppsData?.map((item: UPI) => {
          upiArray.push({
            id: item.id,
            displayName: item.displayName,
            icon: RNPgReactNativeSdk.getIconString(item.icon),
          });
          if (upiArray.length === 4) {
            upi.push(upiArray);
            upiArray = [];
          }
        });
        upi.push(upiArray);
        setupiData(upi);
      })
      .catch(() => {});
  }, []);

  React.useEffect(() => {
    if (customerInviteData.inviteId) {
      getUpiId(customerInviteData.inviteId);
    }
  }, [customerInviteData]);

  const onQRCodeOptionPress = () => {
    setAppPaymentState((appPaymentState) => ({
      ...appPaymentState,
      mode: PaymentMode.UPI,
    }));
    if (customerInviteData && customerInviteData.seller) {
      createPaymentWithoutToken({
        CreatePaymentRequest: {
          sellerWorkspaceId: customerInviteData?.seller?.workspaceId,
          inviteId: customerInviteData?.inviteId,
          amountPaid: paymentData?.amountToPay,
          currencyCode: 'INR',
          generateQr: true,
          paymentProvider: PaymentProvider.CFAUTOCOLLECT,
          virtualVpaId: upiIdresponse?.data?.upi,
        },
      });
    }
  };

  React.useEffect(() => {
    if (createPaymentWithoutTokenResponse.isSuccess && createPaymentWithoutTokenResponse.data) {
      if (createPaymentWithoutTokenResponse.data.qrImage) {
        dispatch(addQRImage(createPaymentWithoutTokenResponse.data.qrImage));
        if (!_.isUndefined(navigate)) {
          setTimeout(() => {
            navigate(
              `${WEBROUTES.UPI_QR_CODE_SCREEN}?${UrlParamKeys.PAYMENT_REQUEST_ID}=${createPaymentWithoutTokenResponse.data.paymentRequestId}`
            );
          }, 100);
        }
      }
      if (createPaymentWithoutTokenResponse?.data?.paymentLink) {
        window.location.href = createPaymentWithoutTokenResponse.data.paymentLink;
      }
    } else if (createPaymentWithoutTokenResponse.isError && createPaymentWithoutTokenResponse?.error)
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: createPaymentWithoutTokenResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
  }, [createPaymentWithoutTokenResponse]);

  return (
    <View style={styles.container}>
      <GradientText
        text={
          workSpaceDetails.data?.businessDetails?.companyName ||
          workSpaceDetails.data?.spaceName
        }
      />
      <View>
        <Text style={styles.headingStyle}>
          {Strings.PAYMENT.toLocaleUpperCase()}
        </Text>
        <Text style={styles.amountStyle}>
          {Strings.RUPEE_SIGN}
          {paymentData?.amountToPay}
        </Text>
      </View>
      <ZCard style={styles.outerCardStyle}>
        <Text style={styles.sectionStyle}>
          {Strings.UPI.toLocaleUpperCase()}
        </Text>
        <ZCard style={styles.upiCardStyle}>
          <UpiOptions
            data={upiData}
            onPress={(id) => {
              _startCheckOut(PaymentMode.UPI, id);
            }}
            upiId={upiIdresponse?.data?.upi}
          />
        </ZCard>
      </ZCard>
      <View style={{ flex: 1 }}>
        <ArrowOptionButton
          icon={
            <Icon name='qr-code' color={colors.zonoWhite.color} size={20} />
          }
          heading={Strings.QR_CODE}
          description={Strings.QR_CODE_DESC}
          triggerNavigation={onQRCodeOptionPress}
          isLoading={
            createPaymentWithoutTokenResponse.isLoading &&
            appPaymentState.mode === PaymentMode.UPI
          }
        />
        <ArrowOptionButton
          icon={
            <Icon name='credit-card' color={colors.zonoWhite.color} size={20} />
          }
          heading={Strings.CARDS}
          description={Strings.CARDS_DESC}
          triggerNavigation={() => {
            InitiatePayment(PaymentMode.CARD);
          }}
          isLoading={
            createPaymentWithoutTokenResponse.isLoading &&
            appPaymentState.mode === PaymentMode.CARD
          }
        />
        <ArrowOptionButton
          icon={
            <SvgAsset SVGComponent={SVGS.Internet} height={20} width={20} />
          }
          heading={Strings.NET_BANKING}
          description={Strings.NET_BANKING_DESC}
          triggerNavigation={() => {
            InitiatePayment(PaymentMode.NET_BANKING);
          }}
          isLoading={
            createPaymentWithoutTokenResponse.isLoading &&
            appPaymentState.mode === PaymentMode.NET_BANKING
          }
        />
      </View>
      <LoadingComponent
        isVisible={isVisible}
        text={Strings.PROCESSING_PAYMENT}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp('2%'),
    marginVertical: hp('2%'),
    width: wp('90%'),
  },
  headingStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 13,
    letterSpacing: 2,
    color: colors.headingColor.color,
    paddingVertical: hp('1%'),
  },
  amountStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 48,
    color: colors.zonoWhite.color,
    paddingBottom: hp('1%'),
  },
  outerCardStyle: {
    backgroundColor: colors.cardBackgrounds.grey,
    marginVertical: hp('1%'),
    paddingTop: hp('2%'),
    borderRadius: 10,
  },
  upiCardStyle: {
    backgroundColor: colors.cardBackgrounds.darkgrey70opacity,
    marginTop: hp('1%'),
    paddingVertical: hp('4%'),
    paddingHorizontal: wp('6%'),
    borderRadius: 10,
  },
  sectionStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 13,
    color: colors.zonoWhite.opacity80,
    paddingHorizontal: wp('5%'),
    paddingTop: hp('1%'),
  },
  // upiOptionTextStyle: {
  //   fontSize: 12,
  //   fontFamily: fontConfig.default.circularStdRegular.fontFamily,
  //   fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  //   color: colors.zonoWhite.color,
  //   paddingTop: hp('2%'),
  // },
  // iconsView: { alignItems: 'center', width: wp('15%'), paddingTop: hp(1) },
  // optionStyle: {
  //   flexDirection: 'column',
  //   alignContent: 'space-between',
  //   paddingBottom: wp('2%'),
  //   paddingHorizontal: wp('2%'),
  //   borderRadius: 10,
  // },
  // formHeadingStyle: {
  //   ...fontConfig.default.circularStdRegular,
  //   fontSize: 16,
  //   color: colors.zonoWhite.color,
  //   paddingVertical: hp(1),
  // },
  // HDivder: {
  //   height: 2,
  //   width: '100%',
  //   backgroundColor: colors.cardBackgrounds.darkerGrey,
  //   marginTop: hp(2),
  // },
});

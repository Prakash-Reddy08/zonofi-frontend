import React, { useEffect, useRef, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, Platform } from 'react-native';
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
  useLazyGetPaymentSettingsQuery,
} from '@zonofi/zono-money-store';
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
} from '@zonofi/zono-money-design-system';
import {
  Strings,
  isWeb,
  TxnStatus,
  PaymentMode,
  PaymentProvider,
  ErrorVariants,
  getBrowserType,
} from '@zonofi/zono-money-helpers';
import RNPgReactNativeSdk from 'react-native-pg-react-native-sdk';
import {
  CreatePaymentResponse,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/zono-money-store';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-easy-icon';
import { UpiOptions, UpiOptionsWeb } from '@zonofi/zono-money-vendor-stack';

/* eslint-disable-next-line */
export interface PaymentOptionsProps {
  navigateToPaymentSuccessScreen: (orderId: string) => void;
  navigate: (
    route: 'qr' | 'timer',
    params: { paymentRequestId: string }
  ) => void;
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
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const [getUpiId, upiIdresponse] = useLazyGetUPIIdQuery();
  const dispatch = useDispatch();
  const [createPaymentWithoutToken, createPaymentWithoutTokenResponse] =
    useCreatePaymentWithOutTokenMutation();
  const [fetchPaymentSettings, paymentSettingsResponse] =
    useLazyGetPaymentSettingsQuery();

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

  const responseHandler = (result: any) => {
    const paymentResponse: PaymentResponse = JSON.parse(result);
    setIsVisible(false);
    if (paymentResponse?.txStatus === TxnStatus.SUCCESS) {
      setIsVisible(false);
      navigateToPaymentSuccessScreen &&
        navigateToPaymentSuccessScreen(paymentResponse.orderId);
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
    if (
      customerInviteData &&
      customerInviteData?.buyer &&
      Platform.OS !== 'web'
    ) {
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
          paymentProvider: PaymentProvider.CASHFREE,
          paymentMode: mode?.toLowerCase(),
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
    if (customerInviteData?.seller?.workspaceId) {
      fetchPaymentSettings({
        sellerWorkSpaceId: customerInviteData?.seller?.workspaceId,
      });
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
    if (
      createPaymentWithoutTokenResponse.isSuccess &&
      !_.isUndefined(createPaymentWithoutTokenResponse.data)
    ) {
      if (createPaymentWithoutTokenResponse.data.qrImage) {
        dispatch(addQRImage(createPaymentWithoutTokenResponse.data.qrImage));
        setTimeout(() => {
          navigate('qr', {
            paymentRequestId:
              createPaymentWithoutTokenResponse.data.paymentRequestId,
          });
        }, 100);
      }

      _startCheckOut(appPaymentState.mode, upiIdresponse.data?.upi);
      if (createPaymentWithoutTokenResponse?.data?.paymentSessionId) {
        if (isWeb()) {
          const paymentSessionId =
            createPaymentWithoutTokenResponse.data.paymentSessionId;
          //@ts-ignore
          const cf = new window.Cashfree(paymentSessionId);
          console.log(cf, 'CFF');
          cf.redirect();
        }
      }
    } else if (
      createPaymentWithoutTokenResponse.isError &&
      createPaymentWithoutTokenResponse?.error
    )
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
      {paymentSettingsResponse?.data &&
      paymentSettingsResponse?.data?.linkSetting?.upi ? (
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
              navigate={navigate}
              upiId={upiIdresponse?.data?.upi}
            />
          </ZCard>
        </ZCard>
      ) : null}
      <View style={{ flex: 1 }}>
        {paymentSettingsResponse?.data &&
        paymentSettingsResponse?.data?.linkSetting?.upi ? (
          <ArrowOptionButton
            icon={
              <Icon name="qr-code" type="material" color={colors.zonoWhite.color} size={20} />
            }
            heading={Strings.QR_CODE}
            description={Strings.QR_CODE_DESC}
            triggerNavigation={onQRCodeOptionPress}
            isLoading={
              createPaymentWithoutTokenResponse.isLoading &&
              appPaymentState.mode === PaymentMode.UPI
            }
          />
        ) : null}
        {paymentSettingsResponse?.data &&
        paymentSettingsResponse?.data?.linkSetting?.creditCard ? (
          <ArrowOptionButton
            icon={
              <Icon
                name="credit-card"
                type="material"
                color={colors.zonoWhite.color}
                size={20}
              />
            }
            heading={Strings.CREDIT_CARD}
            description={Strings.CARDS_DESC}
            triggerNavigation={() => {
              InitiatePayment(PaymentMode.CREDIT_CARD);
            }}
            isLoading={
              createPaymentWithoutTokenResponse.isLoading &&
              appPaymentState.mode === PaymentMode.CREDIT_CARD
            }
          />
        ) : null}
        {paymentSettingsResponse?.data &&
        paymentSettingsResponse?.data?.linkSetting?.debitCard ? (
          <ArrowOptionButton
            icon={
              <Icon
               type='material'
                name="credit-card"
                color={colors.zonoWhite.color}
                size={20}
              />
            }
            heading={Strings.DEBIT_CARD}
            description={Strings.CARDS_DESC}
            triggerNavigation={() => {
              InitiatePayment(PaymentMode.DEBIT_CARD);
            }}
            isLoading={
              createPaymentWithoutTokenResponse.isLoading &&
              appPaymentState.mode === PaymentMode.DEBIT_CARD
            }
          />
        ) : null}
        {paymentSettingsResponse?.data &&
        paymentSettingsResponse?.data?.linkSetting?.netBanking ? (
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
        ) : null}
        {paymentSettingsResponse?.data &&
        paymentSettingsResponse?.data?.linkSetting?.wallet ? (
          <ArrowOptionButton
            icon={
              <SvgAsset SVGComponent={SVGS.Wallet} height={20} width={20} />
            }
            heading={Strings.WALLET}
            description={Strings.WALLET_DESC}
            triggerNavigation={() => {
              InitiatePayment(PaymentMode.ONLINE_WALLET);
            }}
            isLoading={
              createPaymentWithoutTokenResponse.isLoading &&
              appPaymentState.mode === PaymentMode.ONLINE_WALLET
            }
          />
        ) : null}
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
});

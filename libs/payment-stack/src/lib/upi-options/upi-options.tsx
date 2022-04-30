import React, { useEffect, useRef, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import {
  useCreatePaymentMutation,
  useLazyGetPaymentQuery,
  getCustomerInvite,
  store,
  getPayentDetails,
} from '@zonofi/store';
import _ from 'lodash';
import {
  GradientText,
  fontConfig,
  colors,
  ZCard,
  SVGS,
  LoadingComponent,
} from '@zonofi/design-system';
import {
  Strings,
  isWeb,
  // PaymentErrorBottomSheetModalRef,
} from '@zonofi/helpers';
import RNPgReactNativeSdk from 'react-native-pg-react-native-sdk';
import {
  CreatePaymentResponse,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
// import { PaymentErrorBottomSheetModal } from '@zonofi/payment-stack';
import { useSelector } from 'react-redux';

/* eslint-disable-next-line */
export interface UpiOptionsProps {
  navigateToPaymentSuccessScreen: (orderId: string) => void;
}

export interface UPI {
  displayName: string;
  icon: string;
  id: string;
}

export const UpiOptions: React.FC<UpiOptionsProps> = ({
  navigateToPaymentSuccessScreen,
}) => {
  const [upiData, setupiData] = useState<[UPI[]]>([[]]);
  const [createPayment, createPaymentResponse] = useCreatePaymentMutation();
  const [getPayment, getPaymentResponse] = useLazyGetPaymentQuery();
  const customerInviteData = getCustomerInvite(store.getState());
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const [retry, setRetry] = useState(false);
  // const bottomSheetModalRef = useRef<PaymentErrorBottomSheetModalRef>(null);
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
  enum TxnStatus {
    CANCELLED = 'CANCELLED',
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED',
  }
  enum OtherOptions {
    NET_BANKING = 'nb',
    CREDIT_DEBIT = 'cc,dc',
  }
  useEffect(() => {
    if (customerInviteData.seller?.workspaceId) {
      getWorkSpaceData(customerInviteData.seller.workspaceId);
    }
  }, [customerInviteData.seller?.workspaceId]);

  //@ts-ignore
  const paymentData = useSelector((state) => getPayentDetails(state));

  const responseHandler = (result: any) => {
    // console.warn(result, 'result');
    const paymentResponse: PaymentResponse = JSON.parse(result);
    if (paymentResponse?.txStatus !== TxnStatus.SUCCESS) {
      setIsVisible(false);
      // bottomSheetModalRef.current?.showBottomSheetModal();
    } else {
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
    // console.warn(customerInviteData)
    setIsVisible(true);
    upiId &&
      setAppPaymentState((appPaymentState) => ({
        ...appPaymentState,
        appId: upiId,
      }));
    setAppPaymentState((appPaymentState) => ({
      ...appPaymentState,
      mode: mode,
    }));
    if (customerInviteData && customerInviteData?.buyer) {
      createPayment({
        sellerWorkspaceId: customerInviteData?.seller?.workspaceId,
        inviteId: customerInviteData?.inviteId,
        amountPaid: paymentData?.amountToPay,
        currencyCode: 'INR',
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
      .catch((error) => {});
  }, []);

  const others = [
    {
      icon: isWeb() ? <img src={SVGS.CreditCard} /> : <SVGS.CreditCard />,
      title: 'CREDIT AND DEBIT CARDS',
      onPress: () => console.log('CREDIT AND DEBIT CARDS'),
      paymentMode: OtherOptions.CREDIT_DEBIT,
    },
    {
      icon: isWeb() ? <img src={SVGS.Internet} /> : <SVGS.Internet />,
      title: 'NET BANKING',
      onPress: () => console.log('NET BANKING'),
      paymentMode: OtherOptions.NET_BANKING,
    },
  ];
  return (
    <View style={styles.container}>
      <GradientText text={workSpaceDetails?.data?.spaceName} />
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
        {upiData.length > 1 && (
          <Text style={styles.sectionStyle}>
            {Strings.UPI.toLocaleUpperCase()}
          </Text>
        )}
        {upiData.length > 1 && (
          <ZCard style={styles.upiCardStyle}>
            {upiData?.map((upi, index) => {
              return (
                <View
                  key={index}
                  style={{
                    flexDirection: 'row',
                  }}
                >
                  {upi?.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        onPress={() => {
                          _startCheckOut('UPI', item.id);
                        }}
                        style={{
                          flexDirection: 'column',
                          alignContent: 'space-between',
                          paddingBottom: wp('2%'),
                          paddingHorizontal: wp('2%'),
                        }}
                      >
                        <View style={styles.iconsView}>
                          <Image
                            source={{ uri: item?.icon }}
                            style={{ height: 40, width: 40 }}
                          />
                          <Text style={styles.upiOptionTextStyle}>
                            {item.displayName}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              );
            })}
          </ZCard>
        )}
        <Text style={styles.sectionStyle}>
          {upiData?.length > 1
            ? Strings.OTHERS.toLocaleUpperCase()
            : Strings.PAYMENT_OPTIONS.toLocaleUpperCase()}
        </Text>
        <ZCard style={styles.optionCardStyle}>
          {others.map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setAppPaymentState((appPaymentState) => ({
                    ...appPaymentState,
                    paymentMode: item.paymentMode,
                  }));
                  _startCheckOut('WEB', undefined);
                }}
                style={{
                  flexDirection: 'row',
                  alignContent: 'center',
                  paddingVertical: hp('2%'),
                }}
              >
                {item.icon}
                <Text style={styles.otherOptionTextStyle}>{item.title}</Text>
              </TouchableOpacity>
            );
          })}
        </ZCard>
      </ZCard>
      {/* <PaymentErrorBottomSheetModal
        ref={bottomSheetModalRef}
        onChangeMethodPress={() => {}}
        onTryAgainPress={() => {
          _startCheckOut(appPaymentState.mode, appPaymentState.appId);
        }}
        snapPoints={['50%']}
      /> */}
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
    paddingBottom: hp('5%'),
  },
  outerCardStyle: {
    backgroundColor: colors.cardBackgrounds.grey,
    marginVertical: hp('2%'),
    paddingVertical: hp('2%'),
    borderRadius: 10,
  },
  upiCardStyle: {
    backgroundColor: colors.cardBackgrounds.darkgrey70opacity,
    marginVertical: hp('1%'),
    paddingVertical: hp('4%'),
    paddingHorizontal: wp('6%'),
    borderRadius: 10,
  },
  optionCardStyle: {
    backgroundColor: colors.cardBackgrounds.darkgrey70opacity,
    marginVertical: hp('1%'),
    paddingVertical: hp('2%'),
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
  upiOptionTextStyle: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingTop: hp('2%'),
  },
  otherOptionTextStyle: {
    fontSize: 15,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingLeft: wp('6%'),
  },
  iconsView: { alignItems: 'center', width: wp('15%') },
});

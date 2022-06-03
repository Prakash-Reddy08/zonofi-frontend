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
  useCreatePaymentWithOutTokenMutation,
  addQRImage,
  useLazyGetUPIIdQuery,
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
} from '@zonofi/helpers';
import RNPgReactNativeSdk from 'react-native-pg-react-native-sdk';
import {
  CreatePaymentResponse,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { UpiOptionsWeb } from '@zonofi/vendor-stack';

/* eslint-disable-next-line */
export interface PaymentOptionsProps {
  navigateToPaymentSuccessScreen: (orderId: string) => void;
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
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const [getUpiId, upiIdresponse] = useLazyGetUPIIdQuery();
  const dispatch = useDispatch();
  const [createPaymentWithoutToken, createPaymentWithoutTokenResponse] =
    useCreatePaymentWithOutTokenMutation();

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

  useEffect(() => {
    if (customerInviteData.seller?.workspaceId) {
      getWorkSpaceData(customerInviteData.seller.workspaceId);
    }
  }, [customerInviteData.seller?.workspaceId]);

  //@ts-ignore
  const paymentData = useSelector((state) => getPayentDetails(state));

  const responseHandler = (result: any) => {
    const paymentResponse: PaymentResponse = JSON.parse(result);
    if (paymentResponse?.txStatus !== TxnStatus.SUCCESS) {
      setIsVisible(false);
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
        generateQr: false,
        paymentProvider: '',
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

  const [openForm, setOpenForm] = useState(false);

  React.useEffect(() => {
    if (customerInviteData.inviteId) {
      getUpiId(customerInviteData.inviteId);
    }
  }, [customerInviteData]);

  const othersOption = () => {
    return (
      <TouchableOpacity
        onPress={() => setOpenForm(!openForm)}
        style={[
          styles.optionStyle,
          openForm && {
            backgroundColor: colors.cardBackgrounds.blue,
          },
        ]}
      >
        <View style={styles.iconsView}>
          <SvgAsset SVGComponent={SVGS.UpiIcon} height={40} width={40} />
          <Text style={styles.upiOptionTextStyle}>Others </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const onQRCodeOptionPress = () => {
    if (customerInviteData && customerInviteData.seller) {
      createPaymentWithoutToken({
        CreatePaymentRequest: {
          sellerWorkspaceId: customerInviteData?.seller?.workspaceId,
          inviteId: customerInviteData?.inviteId,
          amountPaid: paymentData?.amountToPay,
          currencyCode: 'INR',
          generateQr: true,
          paymentProvider: 'CFAUTOCOLLECT',
          virtualVpaId: 'cashme68dsabcd0wwassd@yesbankltd',
        },
      });
    }
  };

  React.useEffect(() => {
    if (
      createPaymentWithoutTokenResponse.isSuccess &&
      createPaymentWithoutTokenResponse.data.qrImage
    ) {
      console.log(createPaymentWithoutTokenResponse.data.qrImage, 'QRIMAGE');
      dispatch(addQRImage(createPaymentWithoutTokenResponse.data.qrImage));
      if (!_.isUndefined(navigate)) {
        setTimeout(() => {
          navigate(
            `${WEBROUTES.UPI_QR_CODE_SCREEN}?${UrlParamKeys.PAYMENT_REQUEST_ID}=${createPaymentWithoutTokenResponse.data.paymentRequestId}`
          );
        }, 1000);
      }
    }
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
          {!_.isEmpty(upiData[0]) ? (
            upiData?.map((upi, index) => {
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
                          setOpenForm(false);
                        }}
                        style={styles.optionStyle}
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
                  {index === upiData.length - 1 && othersOption()}
                </View>
              );
            })
          ) : isWeb() ? (
            <UpiOptionsWeb
              upiId={upiIdresponse.isSuccess ? upiIdresponse.data.upi : ''}
            />
          ) : (
            othersOption()
          )}

          {openForm && (
            <View>
              <View style={styles.HDivder} />
              <Text style={styles.formHeadingStyle}>
                {Strings.ENTER_YOUR_UPI}
              </Text>
              <FloatingLabelInput
                mode={'flat'}
                label={Strings.ENTER_YOUR_UPI}
                initialValue={''}
                outlineColor={colors.darkGreyBorderColor.color}
                validationRules={[valueRequired, UPIValidate]}
                placeholder={Strings.UPI_PLACE_HOLDER}
                labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
              />
              <Button
                variant={ButtonVariants.gradient_filled_action}
                text={Strings.PAY_WITH_UPI}
                onPress={() => void {}}
                gradientColors={[
                  colors.teritiaryButtonBackgroundColor.firstcolor,
                  colors.teritiaryButtonBackgroundColor.secondcolor,
                ]}
              />
            </View>
          )}
        </ZCard>
      </ZCard>
      <View style={{ flex: 1 }}>
        <ArrowOptionButton
          icon={
            <Icon name="qr-code" color={colors.zonoWhite.color} size={20} />
          }
          heading={Strings.QR_CODE}
          description={Strings.QR_CODE_DESC}
          triggerNavigation={onQRCodeOptionPress}
        />
        <ArrowOptionButton
          icon={
            <Icon name="credit-card" color={colors.zonoWhite.color} size={20} />
          }
          heading={Strings.CARDS}
          description={Strings.CARDS_DESC}
          triggerNavigation={() => void {}}
        />
        <ArrowOptionButton
          icon={
            <SvgAsset SVGComponent={SVGS.Internet} height={20} width={20} />
          }
          heading={Strings.NET_BANKING}
          description={Strings.NET_BANKING_DESC}
          triggerNavigation={() => void {}}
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
  upiOptionTextStyle: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingTop: hp('2%'),
  },
  iconsView: { alignItems: 'center', width: wp('15%'), paddingTop: hp(1) },
  optionStyle: {
    flexDirection: 'column',
    alignContent: 'space-between',
    paddingBottom: wp('2%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 10,
  },
  formHeadingStyle: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.zonoWhite.color,
    paddingVertical: hp(1),
  },
  HDivder: {
    height: 2,
    width: '100%',
    backgroundColor: colors.cardBackgrounds.darkerGrey,
    marginTop: hp(2),
  },
});

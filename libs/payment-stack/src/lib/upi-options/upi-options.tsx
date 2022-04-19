/* eslint-disable jsx-a11y/alt-text */
import React, { useEffect, useState } from 'react';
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
  getPaymentState,
  PaymentDetails,
} from '@zonofi/store';
import {
  GradientText,
  colors as designColors,
  fontConfig,
  colors,
  ZCard,
  SVGS,
} from '@zonofi/design-system';
import { Strings, isWeb } from '@zonofi/helpers';

import RNPgReactNativeSdk from 'react-native-pg-react-native-sdk';
import {
  CreatePaymentResponse,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';

/* eslint-disable-next-line */
export interface UpiOptionsProps {}

export interface UPI {
  displayName: string;
  icon: string;
  id: string;
}

export const UpiOptions: React.FC = ({}) => {
  const [upiData, setupiData] = useState<[UPI[]]>([[]]);
  const [appId, setappId] = useState('');
  const [mode, setmode] = useState('');
  const [createPayment, createPaymentesponse] = useCreatePaymentMutation();
  const [orderId, setOrderId] = useState('');
  const [getPayment, getPaymentResponse] = useLazyGetPaymentQuery();
  const custInviteData = getCustomerInvite(store.getState());
  const [paymentData, SetPaymentData] = useState<PaymentDetails>();
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();

  useEffect(() => {
    if (custInviteData.seller?.workspaceId) {
      getWorkSpaceData(custInviteData.seller.workspaceId);
    }
  }, [custInviteData.seller?.workspaceId]);

  useEffect(() => {
    setTimeout(() => {
      SetPaymentData(getPaymentState(store.getState())?.paymentDetails);
    }, 1000);
  }, []);

  const responseHandler = (result: any) => {
    if (result) getPayment(orderId);
  };

  useEffect(() => {
    if (createPaymentesponse.isSuccess && createPaymentesponse?.data) {
      setOrderId(createPaymentesponse!.data!.order!.id);
      _startPayment(
        createPaymentesponse?.data!,
        mode,
        appId,
        'Test',
        responseHandler
      );
    }
  }, [createPaymentesponse]);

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
    checkout.set('color1', '#6002EE');
    checkout.set('color2', '#ffff1f');
    if (mode === 'UPI') {
      if (appId != null) {
        checkout.set('appName', appId);
      }
      RNPgReactNativeSdk.startPaymentUPI(checkout, env, responseHandler);
    } else {
      RNPgReactNativeSdk.startPaymentWEB(checkout, env, responseHandler);
    }
  };
  const _startCheckOut = (mode: string, upiId?: string) => {
    setappId(upiId!);
    setmode(mode);
    const data = getPaymentState(store.getState())?.paymentDetails;
    if (custInviteData && custInviteData?.buyer) {
      createPayment({
        sellerWorkspaceId: custInviteData?.seller?.workspaceId,
        inviteId: custInviteData?.inviteId,
        amountPaid: data?.amountToPay,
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
    },
    {
      icon: isWeb() ? <img src={SVGS.Internet} /> : <SVGS.Internet />,
      title: 'NET BANKING',
      onPress: () => console.log('NET BANKING'),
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
        <Text style={styles.sectionStyle}>
          {Strings.UPI.toLocaleUpperCase()}
        </Text>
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
        <Text style={styles.sectionStyle}>
          {Strings.OTHERS.toLocaleUpperCase()}
        </Text>
        <ZCard style={styles.optionCardStyle}>
          {others.map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => _startCheckOut('WEB', undefined)}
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

import { colors, fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import {
  ErrorVariants,
  PaymentProvider,
  Strings,
  TransactionStatus,
  UrlParamKeys,
  WEBROUTES,
} from '@zonofi/helpers';
import {
  getCustomerInvite,
  getPaymentDetails,
  showToast,
  store,
  useCreatePaymentMutation,
} from '@zonofi/store';
import React from 'react';

import { View, Text, StyleSheet, Pressable } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface UpiOptionsWebProps {
  upiId: string | undefined;
}

export const UpiOptionsWeb: React.FC<UpiOptionsWebProps> = ({ upiId }) => {
  const [createPayment, createPaymentResponse] = useCreatePaymentMutation();
  const [intentUrl, setIntentUrl] = React.useState('');
  const customerInviteData = getCustomerInvite(store.getState());
  const paymentData = getPaymentDetails(store.getState());
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const upiSvgList = [
    {
      SVG: SVGS.GooglePay,
      intentUrl:
        'tez://upi/pay?pa=UPI&pn=Zonoapp&tr=612827191&am=AMOUNT&cu=INR&mode=00&purpose=00&mc=5732&tn=612827191',
      text: Strings.GPAY,
    },
    {
      SVG: SVGS.PhonePeLogo,
      intentUrl:
        'phonepe://pay?pa=UPI&pn=Zonoapp&tr=612826221&am=AMOUNT&cu=INR&mode=00&purpose=00&mc=5732&tn=612826221',
      text: Strings.PHONEPE,
    },
    {
      SVG: SVGS.PaytmLogo,
      intentUrl:
        'paytm://upi/pay?pa=UPI&pn=Zonoapp&tr=612830521&am=AMOUNT&cu=INR&mode=00&purpose=00&mc=5732&tn=612830521',
      text: Strings.PAYTM,
    },
  ];

  const onOptionsPress = (intentUrl: string) => {
    setIntentUrl(intentUrl);
    if (customerInviteData && customerInviteData.seller) {
      createPayment({
        sellerWorkspaceId: customerInviteData?.seller?.workspaceId,
        inviteId: customerInviteData?.inviteId,
        amountPaid: paymentData?.amountToPay,
        currencyCode: 'INR',
        paymentProvider: PaymentProvider.CFAUTOCOLLECT,
      });
    }
  };

  React.useEffect(() => {
    if (createPaymentResponse?.isSuccess &&
      createPaymentResponse?.data?.responseStatus === TransactionStatus.SUCCESS) {
      setTimeout(() => {
        navigate(
          `${WEBROUTES.UPI_VERIFICATION_TIMER_SCREEN}?${UrlParamKeys.PAYMENT_REQUEST_ID}=${createPaymentResponse.data.order.id}`
        );
      }, 500);
      window.location.href = intentUrl;
    }
    else if (createPaymentResponse.isError && createPaymentResponse?.error)
    dispatch(
      showToast({
        canDisplay: true,
        //@ts-ignore
        message: createPaymentResponse?.error?.data?.message,
        responseStatus: 'Error',
        type: ErrorVariants.DANGER,
      })
    );

  }, [createPaymentResponse]);

  return (
    <View style={styles.container}>
      {upiSvgList.map((value, index) => {
        return (
          <Pressable
            key={Math.random() * index * 100}
            onPress={() => {
              onOptionsPress(
                value.intentUrl
                  .replace('UPI', upiId || 'cashme68dsabcd0wwassd@yesbankltd')
                  .replace('AMOUNT', paymentData?.amountToPay.toString())
              );
            }}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.2 : 1,
              },
            ]}
          >
            <View style={styles.svgContainer}>
              <SvgAsset SVGComponent={value.SVG} height={40} width={40} />
              <Text style={styles.text}>{value.text}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingTop: hp('2%'),
  },
  container: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    marginRight: wp(1),
  },
  svgContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

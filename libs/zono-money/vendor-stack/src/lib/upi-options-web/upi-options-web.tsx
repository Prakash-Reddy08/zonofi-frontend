import {
  colors,
  fontConfig,
  SvgAsset,
  SVGS,
} from '@zonofi/zono-money-design-system';
import {
  PaymentProvider,
  Strings,
  TransactionStatus,
  UrlParamKeys,
  WEBROUTES,
} from '@zonofi/zono-money-helpers';
import {
  ErrorVariants,
  getCustomerInvite,
  getPaymentDetails,
  SelectedUPIApp,
  showToast,
  store,
  updateSelectedUPIApp,
  useCreatePaymentMutation,
} from '@zonofi/zono-money-store';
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
        'tez://upi/pay?pa=UPI&pn=Zonoapp&tr=&am=AMOUNT&cu=INR&mode=00&purpose=00&mc=5732&tn=',
      text: Strings.GPAY,
      option: SelectedUPIApp.GPAY,
    },
    {
      SVG: SVGS.PhonePeLogo,
      intentUrl:
        'phonepe://pay?pa=UPI&pn=Zonoapp&tr=&am=AMOUNT&cu=INR&mode=00&purpose=00&mc=5732&tn=',
      text: Strings.PHONEPE,
      option: SelectedUPIApp.PHONEPE,
    },
    {
      SVG: SVGS.PaytmLogo,
      intentUrl:
        'paytm://upi/pay?pa=UPI&pn=Zonoapp&tr=&am=AMOUNT&cu=INR&mode=00&purpose=00&mc=5732&tn=',
      text: Strings.PAYTM,
      option: SelectedUPIApp.PAYTM,
    },
  ];

  const onOptionsPress = (intentUrl: string, upiOption: SelectedUPIApp) => {
    setIntentUrl(intentUrl);
    dispatch(updateSelectedUPIApp(upiOption));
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
    if (
      createPaymentResponse?.isSuccess &&
      createPaymentResponse?.data?.responseStatus === TransactionStatus.SUCCESS
    ) {
      setTimeout(() => {
        navigate(
          `${WEBROUTES.UPI_VERIFICATION_TIMER_SCREEN}?${UrlParamKeys.PAYMENT_REQUEST_ID}=${createPaymentResponse.data.order.id}`
        );
      }, 500);
      window.location.href = intentUrl;
    } else if (createPaymentResponse.isError && createPaymentResponse?.error)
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
              if (upiId)
                onOptionsPress(
                  value.intentUrl
                    .replace('UPI', upiId)
                    .replace('AMOUNT', paymentData?.amountToPay.toString()),
                  value.option
                );
              else
                dispatch(
                  showToast({
                    canDisplay: true,
                    message: Strings.INVALID_UPI,
                    responseStatus: 'Error',
                    type: ErrorVariants.DANGER,
                  })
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

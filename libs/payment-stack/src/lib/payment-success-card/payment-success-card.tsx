import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
  SVGS,
  Shimmer_PlaceHolder,
} from '@zonofi/design-system';
import { isWeb, Strings } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  getPaymentDetails,
  GetPaymentResponse,
  store,
  useLazyGetPaymentQuery,
} from '@zonofi/store';

/* eslint-disable-next-line */

export interface PaymentSuccessCardProps {
  paymentId: string | null;
}

export const PaymentSuccessCard: React.FC<PaymentSuccessCardProps> = ({
  paymentId,
}) => {
  const [getPayment, getPaymentResponse] = useLazyGetPaymentQuery();
  const [paymentResponse, setPaymentResponse] = useState<GetPaymentResponse>();
  const [canViewPayment, setCanViewPayment] = useState(false);
  const paymentDetails = getPaymentDetails(store.getState());

  useEffect(() => {
    if (paymentId) {
      getPayment(paymentId);
    }
  }, [paymentId]);

  useEffect(() => {
    if (getPaymentResponse?.isSuccess && getPaymentResponse.data) {
      setPaymentResponse(getPaymentResponse?.data);
      setCanViewPayment(true);
    }
  }, [getPaymentResponse]);

  return (
    <View style={styles.container}>
      <Text style={styles.textStyle}>{Strings.MAKE_PAYMENT}</Text>
      <ZCard style={styles.cardStyle}>
        <Text style={styles.paidTextStyle}>
          {Strings.PAID.toLocaleUpperCase()}
        </Text>
        <View style={styles.spacingStyle}>
          <View style={styles.upperStyle}>
            <View style={styles.columnLeft}>
              // will uncomment the shimmer code once the API is working fine
              {/* {getPaymentResponse.data!= undefined && (
              <Shimmer_PlaceHolder
                shimmerColors={[
                  colors.containerColor.color,
                  colors.cardBackgrounds.darkgrey70opacity,
                ]}
                visible={canViewPayment}
                shimmerStyle={styles.cashShimmerStyle}
              > */}
                <GradientText
                  text={`${Strings.RUPEE_SIGN} ${paymentResponse?.amountPaid}`}
                >
                  {Strings.RUPEE_SIGN}
                  {paymentResponse?.amountPaid}
                </GradientText>
              {/* </Shimmer_PlaceHolder> )} */}
            </View>
            <View style={styles.columnRight}>
              {isWeb() ? (
                <img src={SVGS.Tick} height={45} />
              ) : (
                //@ts-ignore
                <SVGS.Tick />
              )}
            </View>
          </View>
        </View>
        <View style={styles.DividerPadding}>
          <View style={styles.HDivider} />
        </View>
        <View style={styles.distributorTextStyle}>
        // will uncomment the shimmer code once the API is working fine
          {/* <Shimmer_PlaceHolder
            shimmerColors={[
              colors.containerColor.color,
              colors.cardBackgrounds.darkgrey70opacity,
            ]}
            visible={canViewPayment}
            shimmerStyle={styles.customerShimmerStyle}
          > */}
            <GradientText text={paymentDetails?.sellerDetails?.name}>
              {paymentDetails?.sellerDetails?.name}
            </GradientText>
          {/* </Shimmer_PlaceHolder> */}
        </View>
      </ZCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
  },
  cardStyle: {
    backgroundColor: colors.cardShadowColor.color,
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('1.5%'),
    borderRadius: 10,
    paddingBottom: hp('4%'),
  },
  paidTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 13,
    letterSpacing: 2,
    paddingLeft: wp('3%'),
  },
  spacingStyle: {
    paddingTop: hp('2%'),
  },
  upperStyle: { flexDirection: 'row', paddingLeft: wp('3%') },
  distributorTextStyle: { paddingLeft: wp('3%') },
  columnLeft: { flexDirection: 'column', width: wp('50%') },
  columnRight: {
    flexDirection: 'column',
    alignContent: 'flex-end',
    paddingLeft: wp('6%'),
  },
  textStyle: {
    marginTop: wp('3%'),
    flex: 1,
    fontSize: 20,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'flex-start',
    paddingBottom: wp('3%'),
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    borderColor: colors.darkGreyBorderColor.color,
    width: wp('80%'),
    marginVertical: hp('0.5%'),
    height: 1,
    borderWidth: 0.5,
    justifyContent: 'flex-start',
    paddingLeft: wp('12%'),
  },
  DividerPadding: {
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
    marginLeft: wp('3%'),
  },
  cashShimmerStyle: {
    borderRadius: 20,
    height: hp('5%'),
    marginBottom: 30,
    width: wp('20%'),
  },
  customerShimmerStyle: {
    borderRadius: 20,
    height: hp('5%'),
    marginBottom: 30,
    width: wp('60%'),
  },
});

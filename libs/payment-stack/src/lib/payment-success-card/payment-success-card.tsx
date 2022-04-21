import {
  colors,
  ZCard,
  fontConfig,
  SVGS,
  LoadingComponent,
  GradientText,
} from '@zonofi/design-system';
import { currencyFormat, isWeb, Strings } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, Linking } from 'react-native';
import {
  BankAccount,
  getCustomerInvite,
  GetPaymentResponse,
  store,
  useLazyGetBankAccountsQuery,
  useLazyGetPaymentQuery,
} from '@zonofi/store';
import _ from 'lodash';

/* eslint-disable-next-line */

export interface PaymentSuccessCardProps {
  paymentId: string | null;
  navigateToPaymentScreen?: () => void;
  cashBackReceived?: number
}

export enum PaymentRequestStatusEnum {
  PENDING = 'P',
  FAILED = 'F',
  SUCCESS = 'S',
  CANCELLED = 'C',
}

export const PaymentSuccessCard: React.FC<PaymentSuccessCardProps> = ({
  paymentId,
  navigateToPaymentScreen,
  cashBackReceived
}) => {
  const [getPayment, getPaymentResponse] = useLazyGetPaymentQuery();
  const [canViewPayment, setCanViewPayment] = useState(false);
  const [isProcessing, setIsProcessing] = useState(true);
  const [bankDetails, setBankDetails] = useState<BankAccount>();
  const customerInviteData = getCustomerInvite(store.getState());
  const [getBankAccount, getBankAccountResponse] = useLazyGetBankAccountsQuery();

  useEffect(() => {
    if (customerInviteData && customerInviteData?.buyer) {
      getBankAccount({
        id: customerInviteData?.buyer?.workspaceId,
        isUsedForCashBack: true,
      });
    }
  }, [customerInviteData]);

  useEffect(() => {
    if (getBankAccountResponse.isSuccess
      && getBankAccountResponse.data
      && getBankAccountResponse.data?.statusCode == 200
      && getBankAccountResponse.data?.bankAccounts?.length > 0) {
      //considering buyer can have only one account
      setBankDetails(getBankAccountResponse?.data?.bankAccounts[0]);
    }
  }, [getBankAccountResponse]);



  useEffect(() => {
    if (paymentId) {
      getPayment(paymentId);
    } else {
      setIsProcessing(false);
    }
  }, [paymentId]);

  useEffect(() => {
    if (getPaymentResponse?.isSuccess && getPaymentResponse.data) {
      setIsProcessing(false);
      if (getPaymentResponse?.data?.status === PaymentRequestStatusEnum.PENDING && paymentId) {
        setIsProcessing(true);
        // need to restrict this after certain time
        getPayment(paymentId);
      } else if (
        (getPaymentResponse.data?.status === PaymentRequestStatusEnum.CANCELLED ||
          getPaymentResponse.data?.status === PaymentRequestStatusEnum.FAILED) &&
        !_.isUndefined(navigateToPaymentScreen)) {
        navigateToPaymentScreen();
      } else if (getPaymentResponse.data?.status === PaymentRequestStatusEnum.SUCCESS) {
        setCanViewPayment(true);
      } else {
        if (!_.isUndefined(navigateToPaymentScreen))
          navigateToPaymentScreen && navigateToPaymentScreen();
      }
    }
  }, [getPaymentResponse]);

  return (
    <View style={styles.container}>
      <LoadingComponent
        isVisible={isProcessing}
        text={'Validating the payment...'}
      />
      <ZCard style={styles.cardStyle}>
        <Text style={styles.paidTextStyle}>
          {Strings.TRANSFERRED.toLocaleUpperCase()}
        </Text>
        <GradientText
          text={ getPaymentResponse.data && `${currencyFormat.format(getPaymentResponse.data?.amountPaid)}`}
          size={38}
        >
          {getPaymentResponse.data && currencyFormat.format(getPaymentResponse.data?.amountPaid)}
        </GradientText>

        {bankDetails && cashBackReceived ? <View style={styles.spacingStyle}>
          <View style={styles.upperStyle}>
            <View style={styles.columnLeft}>
              <Text style={styles.cashbackstyle}>
                {`Cashback ${Strings.RUPEE_SIGN} ${cashBackReceived} credited to your account xxxx${bankDetails?.accountNumber.slice(-4)}.`}
              </Text>
            </View>
            <View style={styles.columnRight}>
              {isWeb() ? (
                <img src={SVGS.Tick} height={40} />
              ) : (
                //@ts-ignore
                <SVGS.Tick />
              )}
            </View>
          </View>
        </View> : null}
        <View style={styles.DividerPadding}>
          <View style={styles.HDivider} />
        </View>
        <View style={styles.distributorTextStyle}>
          <Text style={styles.receiptStyle}>{Strings.VIEW_RECEIPT}</Text>
          <Text
            onPress={() =>
              Linking.openURL(
                'yruenb73hgn8i2ndhbkmqnhbd723gdbjbhcgvbjkfjkbvnjjnvekjdfbvyfvxgvsaghcvxsj'
              )
            }
            style={styles.linkStyle}
          >
            {Strings.DOWNLOAD_RECEIPT.toLocaleUpperCase()}
          </Text>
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
    paddingLeft: wp('4%'),
    paddingRight: wp('2%'),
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
    marginBottom: hp(0.5),
    width: wp('20%'),
  },
  customerShimmerStyle: {
    borderRadius: 20,
    height: hp('5%'),
    marginBottom: hp(3),
    width: wp('60%'),
  },
  cashbackstyle: {
    fontSize: 14,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
  receiptStyle: {
    fontSize: 14,
    color: colors.zonoWhite.color,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
  },
  linkStyle: {
    fontSize: 12,
    color: colors.christmasBrightGreen.color,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    marginTop: hp('2'),
  },
});

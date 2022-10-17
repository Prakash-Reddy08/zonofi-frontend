import {
  colors,
  ZCard,
  fontConfig,
  GradientText,
  SVGS,
  ShimmerPlaceHolder,
} from '@zonofi/zono-money-design-system';
import { currencyFormat, isWeb, Strings } from '@zonofi/zono-money-helpers';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import {
  getCustomerInvite,
  store,
  useLazyGetBankAccountsQuery,
  useLazyGetPaymentQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/zono-money-store';

/* eslint-disable-next-line */

export interface AddBankUPISuccessCardProps {}

export const AddBankUPISuccessCard: React.FC = () => {
  const [getBankAccount, getBankAccountResponse] =
    useLazyGetBankAccountsQuery();
  const custInviteData = getCustomerInvite(store.getState());
  const [canViewCreditAmount, setCanViewCreditAmount] = useState(false);
  const [getPayment, getPaymentResponse] = useLazyGetPaymentQuery();
  const [isProcessing, setIsProcessing] = useState(true);
  const customerInviteData = getCustomerInvite(store.getState());
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();

  useEffect(() => {
    if (customerInviteData.seller?.workspaceId) {
      getWorkSpaceData(customerInviteData.seller.workspaceId);
    }
  }, [customerInviteData.seller?.workspaceId]);
  useEffect(() => {
    if (custInviteData && custInviteData?.buyer) {
      getBankAccount({
        id: custInviteData?.buyer?.workspaceId,
        isUsedForCashBack: true,
      });
    }
  }, [custInviteData]);
  useEffect(() => {
    if (getBankAccountResponse && getBankAccountResponse.isSuccess) {
      setCanViewCreditAmount(true);
    }
  }, [getBankAccountResponse]);
  return (
    <View style={styles.container}>
      <ZCard style={styles.cardStyle}>
        <Text style={styles.paidTextStyle}>
          {Strings.TRANSFERRED.toLocaleUpperCase()}
        </Text>
        <View style={styles.spacingStyle}>
          <View style={styles.upperStyle}>
            <View style={styles.columnLeft}>
              <GradientText
                text={
                  getPaymentResponse.data &&
                  `${currencyFormat.format(
                    getPaymentResponse.data?.amountPaid
                  )}`
                }
                size={isWeb() ? 50 : 38}
              >
                {getPaymentResponse.data &&
                  currencyFormat.format(getPaymentResponse.data?.amountPaid)}
              </GradientText>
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
          <ShimmerPlaceHolder
            visible={canViewCreditAmount}
            shimmerStyle={styles.cashbackShimmerStyle}
          >
            <View style={styles.textgradientStyle}>
              <GradientText
                text={`${Strings.CASHBACK_CREDITED} ${'xxx'}${
                  getBankAccountResponse?.data?.bankAccounts[0]
                    ? getBankAccountResponse?.data?.bankAccounts[0].accountNumber.slice(
                        -3
                      )
                    : ''
                }`}
                size={10}
              ></GradientText>
            </View>
          </ShimmerPlaceHolder>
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
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('1.5%'),
    borderRadius: 10,
    paddingBottom: hp('2%'),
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
    paddingTop: hp('1%'),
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
    borderRadius: 10,
    height: hp('5%'),
    marginBottom: hp(1),
    width: wp('30%'),
  },
  cashbackShimmerStyle: {
    borderRadius: 10,
    height: hp('3%'),
    marginBottom: hp(2),
    width: wp('50%'),
  },
  textgradientStyle: { width: wp(50) },
});

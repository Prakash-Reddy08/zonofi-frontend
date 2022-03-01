import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
  SVGS,
} from '@zonofi/design-system';
import { isWeb, Strings } from '@zonofi/helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useGetInvoiceQuery } from '@zonofi/store';
import { Button } from '@zonofi/design-system';

/* eslint-disable-next-line */
//   export enum CardVariant {
//     without_button = 'without_button',
//   }

export interface PaymentSuccessCardProps {
  // variant?: 'without_button';
}

export const PaymentSuccessCard: React.FC<PaymentSuccessCardProps> = (
  {
    // variant,
  }
) => {
  //   const { data, isLoading, error } = useGetInvoiceQuery({
  //     buyerWorkspaceId: 'dd1c8978-919a-4faf-8780-a7f1a80d52c7',
  //     sellerWorkspaceId: '7d78bdce-7eca-4794-b483-3cc913d8903a',
  //   });
  return (
    <View style={styles.container}>
      <Text style={styles.textStyle}>{Strings.MAKE_PAYMENT}</Text>
      <ZCard style={styles.cardStyle}>
        {/* <View style={styles.sectionStyle}>
          <View style={styles.columnLeft}> */}
        <Text style={styles.paidTextStyle}>
          {Strings.PAID.toLocaleUpperCase()}
        </Text>
        <View style={styles.spacingStyle}>
          <View style={{ flexDirection: 'row',paddingLeft:wp('3%') }}>
            <View style={styles.columnLeft}>
              <GradientText
                colors={[
                  colors.textLinearGradient.firstcolor,
                  colors.textLinearGradient.secondcolor,
                  colors.textLinearGradient.thirdcolor,
                ]}
                size={25}
              >
                {Strings.RUPEE_SIGN}
                {/* {data?.outStandingBalance} */}
                {/* 500 */}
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
        <View style={{paddingLeft:wp('3%')}}>
        <GradientText
          colors={[
            colors.textLinearGradient.firstcolor,
            colors.textLinearGradient.secondcolor,
            colors.textLinearGradient.thirdcolor,
          ]}
          size={25}
        >
          Maxima Electrical Distributors
        </GradientText>
        </View>
      </ZCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
    // marginTop:wp('1%')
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
    paddingLeft:wp('3%')
  },
  spacingStyle: {
    paddingTop: hp('2%'),
  },
  outstandingBalanceStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 25,
  },
  messageStyle: {
    color: colors.zonoWhite.color,
    fontSize: 16,
    paddingTop: hp('5%'),
  },
  overDueTextStyle: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
    color: colors.zonoWhite.color,
    textAlign: 'right',
    fontSize: 12,
  },
  overDueBalanceStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: 'red',
    textAlign: 'right',
  },
  messageTextStyle: {
    color: colors.zonoWhite.color,
    fontSize: 14,
    paddingRight: wp('2%'),
    paddingTop: hp('2%'),
  },
  buttonStyle: {
    borderRadius: 8,
  },
  buttonTextStyle: { fontSize: 12 },
  buttonViewStyle: {
    paddingTop: hp('2%'),
    alignSelf: 'flex-end',
  },
  sectionStyle: { flexDirection: 'row', justifyContent: 'space-between' },
  columnLeft: { flexDirection: 'column', width: wp('50%') },
  columnRight: {
    flexDirection: 'column',
    alignContent: 'flex-end',
    // justifyContent:'flex-end',
    paddingLeft: wp('8%'),
    // paddingBottom:hp('2%')
  },
  overdueSectionStyle: { paddingVertical: hp('2%') },
  textStyle: {
    marginTop: wp('3%'),
    flex: 1,
    fontSize: 20,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'flex-start',
    paddingBottom: wp('3%'),
    // marginHorizontal:wp('10%'),
    // paddingLeft:wp('5%')
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    borderColor: colors.darkGreyBorderColor.color,
    width: wp('80%'),
    marginVertical: hp('0.5%'),
    height: 1,
    borderWidth: 0.5,
    // alignSelf: 'center',
    justifyContent: 'flex-start',
    paddingLeft: wp('12%'),
  },
  DividerPadding: {
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
  },
});

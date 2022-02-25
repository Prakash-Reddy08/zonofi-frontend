import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import { useGetInvoiceQuery } from '@zonofi/store';
import { Button } from '@zonofi/design-system';

/* eslint-disable-next-line */
export enum CardVariant {
  without_button = 'without_button',
}

export interface OutstandingPaymentCardProps {
  variant?: 'without_button';
}

export const OutstandingPaymentCard: React.FC<OutstandingPaymentCardProps> = ({
  variant,
}) => {
  const { data, isLoading, error } = useGetInvoiceQuery({
    buyerWorkspaceId: 'dd1c8978-919a-4faf-8780-a7f1a80d52c7',
    sellerWorkspaceId: '7d78bdce-7eca-4794-b483-3cc913d8903a',
  });
  switch (variant) {
    case CardVariant.without_button:
      return (
        <View style={styles.container}>
          <ZCard style={styles.cardStyle}>
            <Text style={styles.outstandingTextStyle}>
              {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
            </Text>
            <View style={styles.spacingStyle}>
              <GradientText
                colors={[
                  colors.textLinearGradient.firstcolor,
                  colors.textLinearGradient.secondcolor,
                  colors.textLinearGradient.thirdcolor,
                ]}
                size={25}
              >
                {Strings.RUPEE_SIGN}
                {data?.outStandingBalance}
              </GradientText>
            </View>
            <Text style={styles.messageTextStyle}>Due 20 days Ago</Text>
            <Text style={styles.messageStyle}>
              Unlock {data?.outStandingBalance} coins with above payment.
            </Text>
          </ZCard>
        </View>
      );
    default:
      return (
        <View style={styles.container}>
          <ZCard style={styles.cardStyle}>
            <View style={styles.sectionStyle}>
              <View style={styles.columnLeft}>
                <Text style={styles.outstandingTextStyle}>
                  {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
                </Text>
                <Text style={styles.outstandingBalanceStyle}>
                  {Strings.RUPEE_SIGN}
                  {data?.outStandingBalance}
                </Text>
                <Text style={styles.messageStyle}>
                  Unlock {data?.outStandingBalance} coins with above payment.
                </Text>
              </View>
              <View style={styles.columnRight}>
                <View style={styles.overdueSectionStyle}>
                  <Text style={styles.overDueTextStyle}>
                    {Strings.OVERDUE.toLocaleUpperCase()}
                  </Text>
                  <Text style={styles.overDueBalanceStyle}>
                    {Strings.RUPEE_SIGN}
                    {Number(data?.overDueAmount).toFixed(2)}
                  </Text>
                </View>
                <View style={styles.buttonViewStyle}>
                  <Button
                    text={Strings.PAY_NOW.toLocaleUpperCase()}
                    variant={ButtonVariants.gradient_filled_action}
                    gradientColors={[
                      colors.teritiaryButtonBackgroundColor.firstcolor,
                      colors.teritiaryButtonBackgroundColor.secondcolor,
                    ]}
                    textStyle={styles.buttonTextStyle}
                    onPress={() => {
                      void {};
                    }}
                    style={styles.buttonStyle}
                  />
                </View>
              </View>
            </View>
          </ZCard>
        </View>
      );
  }
};

const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
  },
  cardStyle: {
    backgroundColor: colors.cardBackgrounds.grey2,
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('3%'),
    borderRadius: 10,
  },
  outstandingTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 13,
    letterSpacing: 2,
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
  },
  overdueSectionStyle: { paddingVertical: hp('2%') },
});

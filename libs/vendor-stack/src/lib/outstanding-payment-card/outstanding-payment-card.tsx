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
export enum ButtonInputVariants {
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
    case ButtonInputVariants.without_button:
      return (
        <View style={styles.container}>
          <ZCard style={styles.cardStyle}>
            <Text style={styles.outstandingTextStyle}>
              {Strings.TOTAL_OUTSTANDING}
            </Text>
            <View style={styles.sectionOneContainer}>
              <View style={styles.leftColumn}>
                <Text style={styles.outstandingBalanceStyle}>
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
                </Text>
                <Text style={styles.messageTextStyle}>Due 20 days Ago</Text>
                <Text style={styles.messageStyle}>
                  Unlock {data?.outStandingBalance} coins with above payment.
                </Text>
              </View>
              {/* <View style={styles.rightColumn}>
            <Text style={styles.overDueTextStyle}>{Strings.OVERDUE}</Text>
            <Text style={styles.overDueBalanceStyle}>
              {Strings.RUPEE_SIGN}
              {Number(data?.overDueAmount).toFixed(2)}
            </Text>
          </View> */}
            </View>
            {/* <View style={styles.sectionTwoContainer}>
          <View style={styles.leftColumn}>
            <Text style={styles.messageStyle}>
              Due 20 days Ago
            </Text>
            <Text style={styles.messageStyle}>
              Unlock {data?.outStandingBalance} coins with above payment.
            </Text>
          </View>
          {/* <View style={styles.rightColumn}>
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
          </View> */}
            {/* </View> */}
          </ZCard>
        </View>
      );
    default:
      return (
        <View style={styles.container}>
          <ZCard style={styles.cardStyle}>
            <Text style={styles.outstandingTextStyle}>
              {Strings.TOTAL_OUTSTANDING}
            </Text>
            <View style={styles.sectionOneContainer}>
              <View style={styles.leftColumn}>
                <Text style={styles.outstandingBalanceStyle}>
                  {Strings.RUPEE_SIGN}
                  {data?.outStandingBalance}
                </Text>
              </View>
              <View style={styles.rightColumn}>
                <Text style={styles.overDueTextStyle}>{Strings.OVERDUE}</Text>
                <Text style={styles.overDueBalanceStyle}>
                  {Strings.RUPEE_SIGN}
                  {Number(data?.overDueAmount).toFixed(2)}
                </Text>
              </View>
            </View>
            <View style={styles.sectionTwoContainer}>
              <View style={styles.leftColumn}>
                <Text style={styles.messageStyle}>
                  Unlock {data?.outStandingBalance} coins with above payment.
                </Text>
              </View>
              <View style={styles.rightColumn}>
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
          </ZCard>
        </View>
      );
  }
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp('10%'),
  },
  cardStyle: {
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: colors.cardColor.zcolor,
    width: wp('90%'),
    marginHorizontal: wp('2%'),
    marginVertical: hp('2%'),
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('3%'),
    borderRadius: 10,
    borderColor: 'transparent',
  },
  sectionOneContainer: {
    flexDirection: 'row',
    paddingBottom: wp('2%'),
  },
  sectionTwoContainer: {
    flexDirection: 'row',
    paddingTop: wp('2%'),
  },
  leftColumn: { flex: 2 },
  rightColumn: { flex: 1 },
  outstandingBalanceStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 25,
    textTransform: 'uppercase',
    paddingTop: hp('2%'),
  },
  outstandingTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    textTransform: 'uppercase',
    color: colors.zonoWhite.color,
    fontSize: 13,
    letterSpacing: 2,
  },
  overDueTextStyle: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
    textTransform: 'uppercase',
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
  messageStyle: {
    color: colors.zonoWhite.color,
    fontSize: 16,
    paddingRight: wp('2%'),
    paddingTop: hp('2%'),
  },
  messageTextStyle: {
    color: colors.zonoWhite.color,
    fontSize: 14,
    paddingRight: wp('2%'),
    paddingTop: hp('2%'),
  },
  buttonStyle: {
    borderColor: colors.gradientButtonBorder.color,
    borderWidth: 1,
  },
  buttonTextStyle: { fontSize: 12 },
});

export default OutstandingPaymentCard;

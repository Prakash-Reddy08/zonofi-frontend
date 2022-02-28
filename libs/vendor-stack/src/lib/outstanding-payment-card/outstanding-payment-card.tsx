import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React, { useEffect } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import {
  getCustomerInvite,
  store,
  useLazyGetPatyBookAccountQuery,
} from '@zonofi/store';
import { Button } from '@zonofi/design-system';

/* eslint-disable-next-line */
export interface OutstandingPaymentCardProps {
  variant?: 'without_button';
  navigateToOutstandingPaymentScreen?: () => void;
}

/* eslint-disable-next-line */
export enum CardVariant {
  without_button = 'without_button',
}

export const OutstandingPaymentCard: React.FC<OutstandingPaymentCardProps> = ({
  variant,
  navigateToOutstandingPaymentScreen,
}) => {
  const custInviteData = getCustomerInvite(store.getState());

  const [getPartyAccountData, partyAccountData] =
    useLazyGetPatyBookAccountQuery();

  useEffect(() => {
    if (
      custInviteData.buyer?.workspaceId &&
      custInviteData.seller?.workspaceId
    ) {
      getPartyAccountData({
        buyerWorkspaceId: custInviteData.buyer?.workspaceId,
        sellerWorkspaceId: custInviteData.seller?.workspaceId,
      });
    }
  }, [custInviteData]);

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
                {partyAccountData?.data?.outStandingBalance}
              </GradientText>
            </View>
            <Text style={styles.messageTextStyle}>Due 20 days Ago</Text>
            <Text style={styles.messageStyle}>
              Unlock {partyAccountData?.data?.outStandingBalance} coins with
              above payment.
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
                  {partyAccountData?.data?.outStandingBalance}
                </Text>
                <Text style={styles.messageStyle}>
                  Unlock {partyAccountData?.data?.outStandingBalance} coins with
                  above payment.
                </Text>
              </View>
              <View style={styles.columnRight}>
                <View style={styles.overdueSectionStyle}>
                  <Text style={styles.overDueTextStyle}>
                    {Strings.OVERDUE.toLocaleUpperCase()}
                  </Text>
                  <Text style={styles.overDueBalanceStyle}>
                    {Strings.RUPEE_SIGN}
                    {Number(partyAccountData?.data?.overDueAmount).toFixed(2)}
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
                      navigateToOutstandingPaymentScreen &&
                        navigateToOutstandingPaymentScreen();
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
    marginHorizontal: wp('10%'),
  },
  cardStyle: {
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: colors.cardBackgrounds.blue,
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: wp('2%'),
    // marginRight: wp('30%'),
    // marginLeft: wp('30%'),
    width: wp('50%'),
  },
  // leftColumn: { flex: 2 },
  rightColumn: { flex: 1 },
  outstandingBalanceStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 25,
    textTransform: 'uppercase',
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
    paddingHorizontal: wp('5%'),
  },
  buttonStyle: {
    borderColor: colors.gradientButtonBorder.color,
    borderWidth: 1,
  },
  buttonTextStyle: { fontSize: 12 },
  messageTextStyle: {
    color: colors.zonoWhite.color,
    fontSize: 14,
    paddingRight: wp('2%'),
    paddingTop: hp('2%'),
  },
  buttonViewStyle: {
    paddingTop: hp('2%'),
    alignSelf: 'flex-end',
  },
  overdueSectionStyle: { paddingVertical: hp('2%') },
  sectionStyle: { flexDirection: 'row', justifyContent: 'space-between' },
  columnLeft: { flexDirection: 'column', width: wp('50%') },
  columnRight: {
    flexDirection: 'column',
    alignContent: 'flex-end',
  },
  spacingStyle: {
    paddingTop: hp('2%'),
  },
});

export default OutstandingPaymentCard;

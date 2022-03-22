import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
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
export enum CardVariant {
  without_overdue = 'without_overdue',
  without_button = 'without_button',
}

/* eslint-disable-next-line */
export interface OutstandingPaymentCardProps {
  variant?: 'without_overdue' | 'without_button';
  navigateToOutstandingPaymentScreen?: () => void;
  canUpdatePayment? : boolean
}

export const OutstandingPaymentCard: React.FC<OutstandingPaymentCardProps> = ({
  variant,
  navigateToOutstandingPaymentScreen,
  canUpdatePayment
}) => {
  const custInviteData = getCustomerInvite(store.getState());
  const [canViewOverDueSection, setCanViewOverDueSection] = useState(false);

  const [getPartyAccountData, partyAccountData] = useLazyGetPatyBookAccountQuery();

  useEffect(() => {
    if (partyAccountData) {
      if (
        partyAccountData?.data?.overDueAmount &&
        partyAccountData?.data?.overDueAmount === 0
      ) {
        setCanViewOverDueSection(false);
      }
    }
  }, [partyAccountData]);
  useEffect(() => {
    if (
      custInviteData.buyer?.workspaceId &&
      custInviteData.seller?.workspaceId
    ) {
      getPartyAccountData({
        PartyAccountBookRequest:{
          buyerWorkspaceId: custInviteData.buyer?.workspaceId,
          sellerWorkspaceId: custInviteData.seller?.workspaceId,
        },
        canUpdatePayment : canUpdatePayment
      });
    }
  }, [custInviteData]);

  switch (variant) {
    case CardVariant.without_overdue:
      return (
        <View style={styles.container}>
          <ZCard style={styles.cardStyle}>
            <Text style={styles.outstandingTextStyle}>
              {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
            </Text>
            <View style={styles.spacingStyle}>
              <GradientText
                text={
                  Strings.RUPEE_SIGN +
                  partyAccountData?.data?.outStandingBalance
                }
              />
            </View>
            <Text style={styles.messageTextStyle}>Due 20 days Ago</Text>
            <Text style={styles.messageStyle}>
              Unlock {Number(partyAccountData?.data?.outStandingBalance)} coins
              with above payment.
            </Text>
          </ZCard>
        </View>
      );
    case CardVariant.without_button:
      return (
        <View style={styles.container}>
          <ZCard style={styles.cardStyle}>
            <View style={styles.sectionStyle}>
              <View style={styles.columnLeft}>
                <View>
                  <Text style={styles.outstandingTextStyle}>
                    {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
                  </Text>
                  <Text style={styles.outstandingBalanceStyle}>
                    {Strings.RUPEE_SIGN}
                    {partyAccountData?.data?.outStandingBalance}
                  </Text>
                </View>
              </View>
              {canViewOverDueSection ? (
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
                </View>
              ) : null}
            </View>
            <Text style={styles.messageStyle}>
              Unlock {Number(partyAccountData?.data?.outStandingBalance)} coins
              with above payment.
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
                <View>
                  <Text style={styles.outstandingTextStyle}>
                    {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
                  </Text>
                  <Text style={styles.outstandingBalanceStyle}>
                    {Strings.RUPEE_SIGN}
                    {partyAccountData?.data?.outStandingBalance}
                  </Text>
                </View>
                <Text style={styles.messageStyle}>
                  Unlock {Number(partyAccountData?.data?.outStandingBalance)}{' '}
                  coins with above payment.
                </Text>
              </View>
              <View style={styles.columnRight}>
                {canViewOverDueSection ? (
                  <View
                    style={[styles.overdueSectionStyle, { display: 'flex' }]}
                  >
                    <Text style={styles.overDueTextStyle}>
                      {Strings.OVERDUE.toLocaleUpperCase()}
                    </Text>
                    <Text style={styles.overDueBalanceStyle}>
                      {Strings.RUPEE_SIGN}
                      {Number(partyAccountData?.data?.overDueAmount).toFixed(2)}
                    </Text>
                  </View>
                ) : null}
                <View style={styles.buttonViewStyle}>
                  <Button
                    text={Strings.PAY_NOW.toLocaleUpperCase()}
                    variant={ButtonVariants.gradient_filled_action}
                    gradientColors={[
                      colors.teritiaryButtonBackgroundColor.firstcolor,
                      colors.teritiaryButtonBackgroundColor.secondcolor,
                    ]}
                    onPress={() => {
                      navigateToOutstandingPaymentScreen &&
                        navigateToOutstandingPaymentScreen();
                    }}
                    style={styles.buttonStyle}
                    fontSize={12}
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
    paddingTop: hp('1.5%'),
  },
  messageStyle: {
    color: colors.zonoWhite.color,
    fontSize: 16,
    paddingTop: hp('3%'),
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
    color: colors.zonoRed.color1,
    textAlign: 'right',
    paddingTop: hp('1%'),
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
  buttonViewStyle: {
    marginBottom: hp('-1%'),
  },
  sectionStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  columnLeft: {
    flexDirection: 'column',
    width: wp('50%'),
    justifyContent: 'space-between',
  },
  columnRight: {
    flexDirection: 'column',
    alignContent: 'flex-end',
    width: wp('32%'),
    justifyContent: 'space-between',
  },
  overdueSectionStyle: { paddingVertical: hp('2%') },
});

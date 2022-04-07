import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
  ShimmerPlaceHolder,
  SVGS,
} from '@zonofi/design-system';
import { currencyFormat, isWeb, Strings, zCoinValue } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import {
  getCustomerInvite,
  store,
  useLazyGetPartyAccountBookDataByBuyerIdQuery,
  useLazyGetPatyBookAccountQuery,
} from '@zonofi/store';
import { Button } from '@zonofi/design-system';

/* eslint-disable-next-line */
export enum CardVariant {
  without_overdue = 'without_overdue',
  without_button = 'without_button',
  without_button_homescreen = 'without_button_homescreen',
}

/* eslint-disable-next-line */
export interface OutstandingPaymentCardProps {
  variant?: 'without_overdue' | 'without_button' | 'without_button_homescreen';
  navigateToOutstandingPaymentScreen?: () => void;
  canUpdatePayment?: boolean;
}

export const OutstandingPaymentCard: React.FC<OutstandingPaymentCardProps> = ({
  variant,
  navigateToOutstandingPaymentScreen,
  canUpdatePayment,
}) => {
  const custInviteData = getCustomerInvite(store.getState());
  const [canViewVendorData, setCanViewVendorData] = useState(false);
  const [canViewOverDueSection, setCanViewOverDueSection] = useState(false);

  const [getPartyAccountData, partyAccountData] =
    useLazyGetPatyBookAccountQuery();
  const [getPartyAccountDataByBuyerId, partyAccountDataByBuyerId] =
    useLazyGetPartyAccountBookDataByBuyerIdQuery();

  useEffect(() => {
    if (
      custInviteData.buyer?.workspaceId &&
      custInviteData.seller?.workspaceId
    ) {
      getPartyAccountData({
        PartyAccountBookRequest: {
          buyerWorkspaceId: custInviteData.buyer?.workspaceId,
          sellerWorkspaceId: custInviteData.seller?.workspaceId,
        },
        canUpdatePayment: canUpdatePayment,
      });
    }

    if (
      custInviteData.buyer?.workspaceId &&
      variant === CardVariant.without_button_homescreen
    ) {
      getPartyAccountDataByBuyerId({
        buyerWorkspaceId: custInviteData.buyer?.workspaceId,
      });
    }
  }, [custInviteData]);

  useEffect(() => {
    if (partyAccountData && partyAccountData.isSuccess) {
      setCanViewVendorData(true);

      if (partyAccountData?.data?.overDueAmount) setCanViewOverDueSection(true);
      else setCanViewOverDueSection(false);
    }
  }, [partyAccountData]);

  useEffect(() => {
    if (partyAccountDataByBuyerId && partyAccountDataByBuyerId.isSuccess) {
      setCanViewVendorData(true);
      if (partyAccountDataByBuyerId?.data?.overDueAmount)
        setCanViewOverDueSection(true);
      else setCanViewOverDueSection(false);
    }
  }, [partyAccountDataByBuyerId]);

  const renderWithoutButton = (
    outStandingBalance: number | undefined,
    overDueAmount: number | undefined
  ) => {
    return (
      <ZCard style={styles.cardStyle}>
        <View style={styles.sectionStyle}>
          <View style={styles.columnLeft}>
            <ShimmerPlaceHolder
              visible={canViewVendorData}
              shimmerStyle={styles.textlineShimmerStyle}
            >
              <Text style={styles.outstandingTextStyle}>
                {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
              </Text>
            </ShimmerPlaceHolder>
            <ShimmerPlaceHolder
              visible={canViewVendorData}
              shimmerStyle={styles.textlineShimmerStyle}
            >
              <Text style={styles.outstandingBalanceStyle}>
                {Strings.RUPEE_SIGN}
                {outStandingBalance}
              </Text>
            </ShimmerPlaceHolder>
          </View>
          {canViewOverDueSection && (
            <View style={styles.columnRight}>
              <View style={styles.overdueSectionStyle}>
                <ShimmerPlaceHolder
                  visible={canViewVendorData}
                  shimmerStyle={styles.textlineShimmerStyle}
                >
                  <Text style={styles.overDueTextStyle}>
                    {Strings.OVERDUE.toLocaleUpperCase()}
                  </Text>
                </ShimmerPlaceHolder>
                <ShimmerPlaceHolder
                  visible={canViewVendorData}
                  shimmerStyle={styles.textlineShimmerStyle}
                >
                  <Text style={styles.overDueBalanceStyle}>
                    {Strings.RUPEE_SIGN}
                    {Number(overDueAmount).toFixed(2)}
                  </Text>
                </ShimmerPlaceHolder>
              </View>
            </View>
          )}
        </View>
        <Text style={styles.messageStyle}>
          <View style={styles.coinAlignmentStyle}>
            Unlock{' '}
            {isWeb() ? (
              <img
                src={SVGS.ZonoCoin}
                height={18}
                style={{ marginRight: wp('0.5') }}
              />
            ) : (
              <SVGS.ZonoCoin />
            )}{' '}
            {Number(partyAccountData?.data?.outStandingBalance)} coins with
            above payment.
          </View>
        </Text>
      </ZCard>
    );
  };

  switch (variant) {
    case CardVariant.without_overdue:
      return (
          <ZCard style={styles.cardStyle}>
            <ShimmerPlaceHolder
              visible={canViewVendorData}
              shimmerStyle={styles.cardShimmerStyle}
            >
              <Text style={styles.outstandingTextStyle}>
                {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
              </Text>
            </ShimmerPlaceHolder>
            <View style={styles.spacingStyle}>
              <ShimmerPlaceHolder
                visible={canViewVendorData}
                shimmerStyle={styles.cashShimmerStyle}
              >
                <GradientText
                  text={
                    currencyFormat.format(Number(partyAccountData?.data?.outStandingBalance.toString()))
                  }
                />
              </ShimmerPlaceHolder>
            </View>
          <ShimmerPlaceHolder
            visible={canViewVendorData}
            shimmerStyle={styles.daysTextShimmerStyle}
          >
            <Text style={styles.messageTextStyle}>Due 20 days Ago</Text>
          </ShimmerPlaceHolder> 
          <ShimmerPlaceHolder
            visible={canViewVendorData}
            shimmerStyle={styles.textlineShimmerStyle}
          >
            <Text style={styles.messageStyle}>
              {partyAccountData?.data?.outStandingBalance ? (
                <View style={styles.coinAlignmentStyle}>
                  Unlock
                  {isWeb() ? (
                    <img
                      src={SVGS.ZonoCoin}
                      height={18}
                      style={{ marginRight: wp('0.5'), marginLeft: wp('0.5') }}
                    />
                  ) : (
                    <SVGS.ZonoCoin />
                  )}
                  {zCoinValue(partyAccountData?.data?.outStandingBalance)}{' '}
                  coins with above payment.
                </View>
              ) : null}
            </Text>
          </ShimmerPlaceHolder>
        </ZCard>
      );
    case CardVariant.without_button:
      return renderWithoutButton(
        partyAccountData?.data?.outStandingBalance,
        partyAccountData?.data?.overDueAmount
      );
    case CardVariant.without_button_homescreen:
      return renderWithoutButton(
        partyAccountDataByBuyerId?.data?.outStandingBalance,
        partyAccountDataByBuyerId?.data?.overDueAmount
      );
    default:
      return (
        <ZCard style={styles.cardStyle}>
          <View style={styles.sectionStyle}>
            <View style={styles.columnLeft}>
              <View>
                <ShimmerPlaceHolder
                  visible={canViewVendorData}
                  shimmerStyle={styles.cardShimmerStyle}
                >
                  <Text style={styles.outstandingTextStyle}>
                    {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
                  </Text>
                </ShimmerPlaceHolder>
                <ShimmerPlaceHolder
                  visible={canViewVendorData}
                  shimmerStyle={styles.cashShimmerStyle}
                >
                  <Text style={styles.outstandingBalanceStyle}>
                    {currencyFormat.format(Number(partyAccountData?.data?.outStandingBalance))}
                  </Text>
                </ShimmerPlaceHolder>
              </View>
              <View>
                <ShimmerPlaceHolder
                  visible={canViewVendorData}
                  shimmerStyle={styles.textShimmerStyle}
                >
                  
                    {partyAccountData?.data?.outStandingBalance ? (
                      <Text style={styles.messageStyle}>
                      <View style={styles.coinAlignmentStyle}>
                        <Text style={styles.messageStyle}>
                        {Strings.UNLOCK}{' '}
                        {isWeb() ? (
                          <img
                            src={SVGS.ZonoCoin}
                            height={16}
                          />
                        ) : (
                          <SVGS.ZonoCoin />
                        )}
                        {' '}{zCoinValue(
                          partyAccountData?.data?.outStandingBalance
                        )}
                        {' '}{Strings.COINS}
                        </Text>
                      </View>
                      </Text>
                    ) : null}
                </ShimmerPlaceHolder>
              </View>
            </View>
            <View style={styles.columnRight}>
              {canViewOverDueSection && (
                <View style={[styles.overdueSectionStyle, { display: 'flex' }]}>
                  <ShimmerPlaceHolder
                    visible={canViewVendorData}
                    shimmerStyle={styles.subTextShimmerStyle}
                  >
                    <Text style={styles.overDueTextStyle}>
                      {Strings.OVERDUE.toLocaleUpperCase()}
                    </Text>
                  </ShimmerPlaceHolder>
                  <ShimmerPlaceHolder
                    visible={canViewVendorData}
                    shimmerStyle={styles.subOverDueTextShimmerStyle}
                  >
                    <Text style={styles.overDueBalanceStyle}>
                      {Strings.RUPEE_SIGN}
                      {Number(partyAccountData?.data?.overDueAmount).toFixed(2)}
                    </Text>
                  </ShimmerPlaceHolder>
                </View>
              )}
              <View style={styles.buttonViewStyle}>
                <ShimmerPlaceHolder
                  visible={canViewVendorData}
                  shimmerStyle={styles.buttonShimmerStyle}
                >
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
                </ShimmerPlaceHolder>
              </View>
            </View>
          </View>
        </ZCard>
      );
  }
};

const styles = StyleSheet.create({
  cardStyle: {
    width: wp('90%'),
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
    marginTop:hp('1%')
  },
  messageStyle: {
    color: colors.zonoWhite.color,
    fontSize: 16,
    textAlign:'left'
    // lineHeight:20,
  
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
    paddingBottom: hp('2%'),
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
  cardShimmerStyle: {
    borderRadius: 10,
    height: hp('1.5%'),
    marginBottom: hp(2),
    width: wp('45%'),
  },
  cashShimmerStyle: {
    borderRadius: 10,
    height: hp('3.5%'),
    marginBottom: hp(3.5),
    width: wp('30%'),
  },
  textShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: hp(1.5),
    width: wp('47%'),
  },
  subTextShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 10,
    width: wp('15%'),
    alignSelf: 'flex-end',
  },
  subOverDueTextShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 5,
    width: wp('10%'),
    alignSelf: 'flex-end',
  },
  buttonShimmerStyle: {
    borderRadius: 10,
    height: hp('7%'),
    marginBottom: 5,
    width: wp('30%'),
  },
  daysTextShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: hp(3),
    width: wp('35%'),
  },
  textlineShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: hp(2),
    width: wp('75%'),
  },
  coinAlignmentStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    lineHeight:25
  },
});

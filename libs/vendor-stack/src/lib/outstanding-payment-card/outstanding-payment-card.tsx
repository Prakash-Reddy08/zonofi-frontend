import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
  ShimmerPlaceHolder,
  SVGS,
  SvgAsset,
} from '@zonofi/design-system';
import { currencyFormat, getZcoins, Strings } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import {
  getCustomerInvite,
  store,
  updatePayableAmount,
  useGetPartyAccountBookDataByBuyerIdMutation,
  useGetPatyBookAccountMutation,
} from '@zonofi/store';
import { Button } from '@zonofi/design-system';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export enum CardVariant {
  without_overdue = 'without_overdue',
  without_button = 'without_button',
}

/* eslint-disable-next-line */
export interface OutstandingPaymentCardProps {
  variant?: 'without_overdue' | 'without_button';
  navigateToOutstandingPaymentScreen?: () => void;
  fromHomeScreen?: boolean;
}

export const OutstandingPaymentCard: React.FC<OutstandingPaymentCardProps> = ({
  variant,
  navigateToOutstandingPaymentScreen,
  fromHomeScreen,
}) => {
  const custInviteData = getCustomerInvite(store.getState());
  const [canViewVendorData, setCanViewVendorData] = useState(false);
  const [canViewOverDueSection, setCanViewOverDueSection] = useState(false);
  const [canViewOutstandingBalance, setCanViewOutstandingBalance] =
    useState(false);
  const [getPartyAccountData, partyAccountData] =
    useGetPatyBookAccountMutation();
  const [getPartyAccountDataByBuyerId, partyAccountDataByBuyerId] =
    useGetPartyAccountBookDataByBuyerIdMutation();
  const dispatch = useDispatch();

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

    if (
      custInviteData.buyer?.workspaceId &&
      variant === CardVariant.without_button &&
      fromHomeScreen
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
      if (partyAccountData?.data?.outStandingBalance)
        setCanViewOutstandingBalance(true);
      else setCanViewOutstandingBalance(false);
    }
  }, [partyAccountData]);

  useEffect(() => {
    if (partyAccountDataByBuyerId && partyAccountDataByBuyerId.isSuccess) {
      setCanViewVendorData(true);
      if (partyAccountDataByBuyerId?.data?.overDueAmount)
        setCanViewOverDueSection(true);
      else setCanViewOverDueSection(false);
      if (partyAccountData?.data?.outStandingBalance)
        setCanViewOutstandingBalance(true);
      else setCanViewOutstandingBalance(false);
    }
  }, [partyAccountDataByBuyerId]);

  const renderWithoutButton = (
    outStandingBalance: number | undefined,
    overDueAmount: number | undefined
  ) => {
    return (
      <>
        {canViewOutstandingBalance && (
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
                    {currencyFormat.format(Number(outStandingBalance))}
                  </Text>
                </ShimmerPlaceHolder>
              </View>
              <View style={styles.columnRight}>
                {canViewOverDueSection && (
                  <>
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
                        {currencyFormat.format(Number(overDueAmount))}
                      </Text>
                    </ShimmerPlaceHolder>
                  </>
                )}
              </View>
            </View>
            {outStandingBalance && (
              <Text style={styles.messageStyle}>
                {Strings.UNLOCK}{' '}
                <View style={styles.coinAlignmentStyle}>
                  <SvgAsset
                    SVGComponent={SVGS.ZonoCoin}
                    height={16}
                    width={16}
                  />
                </View>{' '}
                {`${getZcoins(outStandingBalance)} ${Strings.COINS}`}
              </Text>
            )}
          </ZCard>
        )}
      </>
    );
  };

  switch (variant) {
    case CardVariant.without_overdue:
      return (
        <>
          {canViewOutstandingBalance && (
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
                    text={currencyFormat.format(
                      Number(
                        partyAccountData?.data?.outStandingBalance.toString()
                      )
                    )}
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
                {partyAccountData?.data?.outStandingBalance && (
                  <Text style={styles.messageStyle}>
                    {Strings.UNLOCK}{' '}
                    <View style={styles.coinAlignmentStyle}>
                      <SvgAsset
                        SVGComponent={SVGS.ZonoCoin}
                        height={16}
                        width={16}
                      />
                    </View>{' '}
                    {`${getZcoins(
                      partyAccountData?.data?.outStandingBalance
                    )} ${Strings.COINS}`}
                  </Text>
                )}
              </ShimmerPlaceHolder>
            </ZCard>
          )}
        </>
      );
    case CardVariant.without_button:
      if (fromHomeScreen)
        return renderWithoutButton(
          partyAccountDataByBuyerId?.data?.outStandingBalance,
          partyAccountDataByBuyerId?.data?.overDueAmount
        );
      else
        return renderWithoutButton(
          partyAccountData?.data?.outStandingBalance,
          partyAccountData?.data?.overDueAmount
        );
    default:
      return (
        <>
          {canViewOutstandingBalance && (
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
                        {currencyFormat.format(
                          Number(partyAccountData?.data?.outStandingBalance)
                        )}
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
                          {Strings.UNLOCK}{' '}
                          <View style={styles.coinAlignmentStyle}>
                            <SvgAsset
                              SVGComponent={SVGS.ZonoCoin}
                              height={16}
                              width={16}
                            />
                          </View>{' '}
                          {`${getZcoins(
                            partyAccountData?.data?.outStandingBalance
                          )} ${Strings.COINS}`}
                        </Text>
                      ) : null}
                    </ShimmerPlaceHolder>
                  </View>
                </View>
                <View style={styles.columnRight}>
                  {canViewOverDueSection && (
                    <View>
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
                          {currencyFormat.format(
                            Number(partyAccountData?.data?.overDueAmount)
                          )}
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
                          let amountToPay =
                            partyAccountData?.data?.overDueAmount;
                          if (
                            amountToPay == 0 &&
                            partyAccountData?.data?.outStandingBalance
                          ) {
                            amountToPay =
                              partyAccountData?.data?.outStandingBalance;
                          }
                          if (amountToPay) {
                            dispatch(
                              updatePayableAmount({
                                amountToPay: amountToPay,
                                canPay: true,
                              })
                            );
                          }
                          navigateToOutstandingPaymentScreen &&
                            navigateToOutstandingPaymentScreen();
                        }}
                        style={[styles.buttonStyle]}
                        fontSize={12}
                      />
                    </ShimmerPlaceHolder>
                  </View>
                </View>
              </View>
            </ZCard>
          )}
        </>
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
    paddingTop: hp(0.5),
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
    textAlign: 'left',
    paddingTop: hp(2),
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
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
  },
  messageTextStyle: {
    color: colors.zonoWhite.color,
    fontSize: 14,
    paddingRight: wp('2%'),
    paddingTop: hp(0.5),
  },
  buttonStyle: {
    borderRadius: 8,
    // paddingVertical: hp(0.2),
    width: wp(30),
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
    paddingTop: hp(2),
  },
  // overdueSectionStyle: { paddingVertical: hp('2%') },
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
    top: 2,
  },
});

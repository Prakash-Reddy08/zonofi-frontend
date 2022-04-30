import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ShimmerPlaceHolder,
  SvgAsset,
  SVGS,
  ButtonVariants,
  colors,
  fontConfig,
  Button,
  GradientText,
} from '@zonofi/design-system';
import { Strings, currencyFormat, getZcoins } from '@zonofi/helpers';
import {
  getCustomerInvite,
  store,
  useGetPatyBookAccountMutation,
  updatePayableAmount,
} from '@zonofi/store';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface OutstandingBottomSheetProps {
  navigateToOutstandingPaymentScreen: () => void;
}

export const OutstandingBottomSheet: React.FC<OutstandingBottomSheetProps> = ({
  navigateToOutstandingPaymentScreen,
}) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['30%', '40%'], []);

  const custInviteData = getCustomerInvite(store.getState());
  const [canViewVendorData, setCanViewVendorData] = useState(false);
  const [canViewOverDueSection, setCanViewOverDueSection] = useState(false);

  const [getPartyAccountData, partyAccountData] =
    useGetPatyBookAccountMutation();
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
  }, [custInviteData]);

  useEffect(() => {
    if (partyAccountData && partyAccountData.isSuccess) {
      setCanViewVendorData(true);
      if (partyAccountData?.data?.overDueAmount) setCanViewOverDueSection(true);
      else setCanViewOverDueSection(false);
    }
  }, [partyAccountData]);

  return (
    // <View style={styles.container}>
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      backgroundStyle={{
        backgroundColor: colors.cardBackgrounds.blue,
      }}
    >
      <View style={styles.contentContainer}>
        <View style={styles.leftContainer}>
          <ShimmerPlaceHolder
            visible={canViewVendorData}
            shimmerStyle={styles.cardShimmerStyle}
          >
            <Text style={styles.outstandingTextStyle}>
              {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
            </Text>
          </ShimmerPlaceHolder>
          <View style={styles.outstandingContainer}>
            <ShimmerPlaceHolder
              visible={canViewVendorData}
              shimmerStyle={styles.cashShimmerStyle}
            >
              <GradientText
                text={currencyFormat.format(
                  Number(partyAccountData?.data?.outStandingBalance)
                )}
                size={35}
              />
            </ShimmerPlaceHolder>
          </View>
          <ShimmerPlaceHolder
            visible={canViewVendorData}
            shimmerStyle={styles.textShimmerStyle}
          >
            {partyAccountData?.data?.outStandingBalance && (
              <View style={styles.messageContainer}>
                <Text style={styles.messageStyle}>
                  {Strings.UNLOCK}{' '}
                  <SvgAsset
                    SVGComponent={SVGS.ZonoCoin}
                    height={16}
                    width={16}
                  />
                  {` ${getZcoins(partyAccountData?.data?.outStandingBalance)} ${
                    Strings.COINS
                  }`}
                </Text>
              </View>
            )}
          </ShimmerPlaceHolder>
        </View>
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
      </View>
      <View style={styles.buttonContainer}>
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
              let amountToPay = partyAccountData?.data?.overDueAmount;
              if (
                amountToPay == 0 &&
                partyAccountData?.data?.outStandingBalance
              ) {
                amountToPay = partyAccountData?.data?.outStandingBalance;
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
          />
        </ShimmerPlaceHolder>
      </View>
    </BottomSheet>
    // </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(6),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftContainer: { width: wp(55) },
  outstandingTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 13,
    letterSpacing: 2,
  },
  outstandingContainer: { paddingVertical: hp(1.5) },
  messageContainer: { flexDirection: 'row' },
  messageStyle: {
    color: colors.zonoWhite.color,
    fontSize: 16,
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
  buttonContainer: { paddingHorizontal: wp(3) },
});

export default OutstandingBottomSheet;

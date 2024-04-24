import BottomSheet from '@gorhom/bottom-sheet';
import {
  ShimmerPlaceHolder,
  SvgAsset,
  SVGS,
  ButtonVariants,
  colors,
  fontConfig,
  Button,
  GradientText,
} from '@zonofi/zono-money-design-system';
import { Strings, currencyFormat, getZcoins } from '@zonofi/zono-money-helpers';
import {
  getCustomerInvite,
  store,
  useGetPatyBookAccountMutation,
  updatePayableAmount,
  CustomersEntity,
} from '@zonofi/zono-money-store';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface OutstandingBottomSheetProps {
  triggerNavigation: () => void;
}

export const OutstandingBottomSheet: React.FC<OutstandingBottomSheetProps> = ({
  triggerNavigation,
}) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['10%', '45%'], []);

  const custInviteData = getCustomerInvite(store.getState());
  const [canViewVendorData, setCanViewVendorData] = useState(false);
  const [canViewOverDueSection, setCanViewOverDueSection] = useState(false);
  const [customer, setCustomer] = useState<CustomersEntity>();

  const [getPartyAccountData, partyAccountData] =
    useGetPatyBookAccountMutation();
  const dispatch = useDispatch();

  useEffect(() => {
    if (
      custInviteData.buyer?.workspaceId &&
      custInviteData.seller?.workspaceId
    ) {
      getPartyAccountData({
        inviteId: custInviteData?.inviteId,
        sellerWorkspaceId: custInviteData.seller?.workspaceId,
        includeOverDue: true,
      });
    }
  }, [custInviteData]);

  useEffect(() => {
    if (partyAccountData && partyAccountData.isSuccess) {
      setCanViewVendorData(true);

      setCustomer(
        partyAccountData?.data.customers?.find(
          (x) => x.inviteId === custInviteData?.inviteId
        )
      );
      if (
        partyAccountData?.data.customers?.find(
          (x) => x.inviteId === custInviteData?.inviteId
        )?.overdueAmount
      )
        setCanViewOverDueSection(true);
      else setCanViewOverDueSection(false);
    }
  }, [partyAccountData]);

  const getAmountToPay = () => {
    let amountToPay = customer?.overdueAmount;
    if (amountToPay == 0 && customer?.outStandingBalance) {
      amountToPay = customer?.outStandingBalance;
    }
    if (amountToPay) {
      dispatch(
        updatePayableAmount({
          amountToPay: amountToPay,
          canPay: true,
        })
      );
    }
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      backgroundStyle={{
        backgroundColor: colors.cardBackgrounds.blue,
      }}
      index={0}
    >
      <View style={styles.contentContainer}>
        <View style={styles.topContainer}>
          <View style={{ paddingVertical: hp(1) }}>
            <ShimmerPlaceHolder
              visible={canViewVendorData}
              shimmerStyle={styles.cardShimmerStyle}
            >
              <Text style={styles.outstandingTextStyle}>
                {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
              </Text>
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
        {partyAccountData?.data?.outStandingBalance ? (
          <ShimmerPlaceHolder
            visible={canViewVendorData}
            shimmerStyle={styles.textShimmerStyle}
          >
            <View style={styles.messageContainer}>
              <Text style={styles.messageStyle}>
                {`${Strings.UNLOCK} `}
                <SvgAsset SVGComponent={SVGS.ZonoCoin} height={16} width={16} />
                {` ${getZcoins(partyAccountData?.data?.outStandingBalance)} ${
                  Strings.COINS
                }`}
              </Text>
            </View>
          </ShimmerPlaceHolder>
        ) : null}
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
              getAmountToPay();
              triggerNavigation && triggerNavigation();
            }}
          />
        </ShimmerPlaceHolder>
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(6),
  },
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp(83),
  },
  outstandingTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 13,
    letterSpacing: 2,
  },
  messageContainer: { flexDirection: 'row', width: wp(50) },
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

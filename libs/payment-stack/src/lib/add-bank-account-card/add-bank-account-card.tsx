import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  ShimmerPlaceHolder,
} from '@zonofi/design-system';
import { isWeb, Strings } from '@zonofi/helpers';
import React, { useState, useEffect } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Button } from '@zonofi/design-system';
import {
  BankAccount,
  getCustomerInvite,
  store,
  UPIAccount,
  useLazyGetBankAccountsQuery,
} from '@zonofi/store';

/* eslint-disable-next-line */

export interface AddBankAccountCardProps {
  navigateToAddBankAccount: (option: string) => void;
}

export const AddBankAccountCard: React.FC<AddBankAccountCardProps> = ({
  navigateToAddBankAccount,
}) => {
  const [getBankAccount, getBankAccountResponse] =
    useLazyGetBankAccountsQuery();
  const [bankDetails, setBankDetails] = useState<BankAccount>();
  const custInviteData = getCustomerInvite(store.getState());
  const [canShowAddBankAccountCard, setCanshowAddBankAccountCard] =
    useState(true);
  const [canViewCard, setCanViewCard] = useState(false);
  //Yet to be implemented - DOnt have API
  const [upiDetails, setUpidetails] = useState<UPIAccount>();

  useEffect(() => {
    if (bankDetails && upiDetails) {
      setCanshowAddBankAccountCard(false);
    }
  }, [bankDetails, upiDetails]);

  useEffect(() => {
    if (custInviteData && custInviteData?.buyer) {
      getBankAccount({
        id: custInviteData?.buyer?.workspaceId,
        isUsedForCashBack: true,
      });
    }
  }, [custInviteData]);

  useEffect(() => {
    if (getBankAccountResponse.isSuccess && getBankAccountResponse.data) {
      if (
        getBankAccountResponse.data?.statusCode == 200 &&
        getBankAccountResponse.data?.bankAccounts?.length > 0
      ) {
        //considering buyer can have only one account
        setBankDetails(getBankAccountResponse?.data?.bankAccounts[0]);
      }
    }
  }, [getBankAccountResponse]);

  // Display this section only if there are no bankdetails assosciated
  return canShowAddBankAccountCard ? (
    // <ShimmerPlaceHolder visible={canViewCard}
    // shimmerStyle={styles.shimmerCardStyle}>
    <ZCard style={styles.cardStyle}>
      <View style={styles.totView}>
        <View style={styles.columnLeft}>
          <View style={styles.spacingStyle}>
            {/* <ShimmerPlaceHolder visible={canViewCard}
              shimmerStyle={styles.cashBackShimmerStyle}> */}
            <Text style={styles.cashBackStyle}>
              {Strings.CLAIM} {Strings.RUPEE_SIGN}50 {Strings.CLAIMCASH_BACK}
            </Text>
             {/* </ShimmerPlaceHolder> 
             <ShimmerPlaceHolder visible={canViewCard}
              shimmerStyle={styles.cashSubBackShimmerStyle}>
            <Text style={styles.cashBackStyle}>
            </Text>
            </ShimmerPlaceHolder>  */}
          </View>

          <View style={styles.spacingStyle}>
            {/* <ShimmerPlaceHolder
              visible={canViewCard}
              shimmerStyle={styles.creditShimmerStyle}
            > */}
              <Text style={styles.creditInfoStyle}>{Strings.CREDIT_INFO}</Text>
            {/* </ShimmerPlaceHolder>
            <ShimmerPlaceHolder
              visible={canViewCard}
              shimmerStyle={styles.creditSubShimmerStyle}
            >
              <Text style={styles.creditInfoStyle}></Text>
            </ShimmerPlaceHolder> */}
          </View>
          <View style={[styles.spacingStyle, styles.addspacingStyle]}>
          {/* <ShimmerPlaceHolder
              visible={canViewCard}
              shimmerStyle={styles.buttonShimmerStyle}
            >  */}
            <Button
              variant={ButtonVariants.color_filled_action}
              text={
                bankDetails
                  ? Strings.ADD_UPI_ACCOUNT.toLocaleUpperCase()
                  : Strings.ADD_BANK_ACCOUNT.toLocaleUpperCase()
              }
              onPress={() => {
                navigateToAddBankAccount(
                  bankDetails
                    ? Strings.SELECTED_OPTION_UPI.toLocaleUpperCase()
                    : Strings.SELECTED_OPTION_BANK.toLocaleUpperCase()
                );
              }}
              style={styles.addbankaccountButtonStyle}
              textStyle={{
                fontSize: 14,
                fontFamily: fontConfig.default.mulishBold.fontFamily,
                fontWeight: fontConfig.default.mulishBold.fontWeight,
                textAlign: 'left',
              }}
            />
            {/* </ShimmerPlaceHolder> */}
          </View>
        </View>
        <View style={[styles.columnRight, styles.totImgStyle]}>
          {isWeb() ? (
            <Image
              source={{
                uri: 'https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/zonofi/campaign/image_36_3x-removebg-preview.png',
              }}
              style={styles.webBackgroundImage}
            />
          ) : (
            //@ts-ignore
            <Image
              source={{
                uri: 'https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/zonofi/campaign/image_36_3x-removebg-preview.png',
              }}
              style={styles.backgroundImage}
            />
          )}
        </View>
      </View>
    </ZCard>
  ) : // {/* </ShimmerPlaceHolder> */}
  null;
};

const styles = StyleSheet.create({
  cardStyle: {
    width: wp('90%'),
    marginTop: wp('3%'),
    backgroundColor: colors.addbankaccountCard.color,
    paddingHorizontal: wp('1.5%'),
    borderRadius: 10,
  },
  paidTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 13,
    letterSpacing: 2,
  },
  spacingStyle: {
    paddingTop: hp('2%'),
  },
  addspacingStyle: {
    paddingTop: hp('4%'),
  },

  messageStyle: {
    color: colors.zonoWhite.color,
    fontSize: 16,
    paddingTop: hp('5%'),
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
  columnLeft: {
    flexDirection: 'column',
    width: wp('50%'),
    paddingLeft: wp('3%'),
    paddingBottom: hp('2%'),
  },
  columnRight: {
    flexDirection: 'column',
    alignContent: 'flex-end',
  },
  totView: { flexDirection: 'row' },
  textStyle: {
    marginTop: wp('3%'),
    flex: 1,
    fontSize: 20,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'flex-start',
    paddingBottom: wp('1%'),
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    borderColor: colors.darkGreyBorderColor.color,
    width: wp('85%'),
    marginVertical: hp('0.5%'),
    height: 1,
    borderWidth: 0.5,
    justifyContent: 'flex-start',
    paddingLeft: wp('10%'),
  },
  DividerPadding: {
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
  },
  cashBackStyle: {
    fontSize: 24,
    alignSelf: 'flex-start',
    color: colors.text.dark,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
  creditInfoStyle: {
    fontSize: 16,
    alignSelf: 'flex-start',
    color: colors.text.dark,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  addbankaccountButtonStyle: {
    backgroundColor: colors.downloadCardColor.buttonColor,
    width: wp('45'),
    justifyContent: 'flex-start',
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 5,
  },
  addbankaccountButtonTextStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.mulishBold.fontFamily,
    fontWeight: fontConfig.default.mulishBold.fontWeight,
    textAlign: 'left',
  },
  totImgStyle: { justifyContent: 'flex-end' },
  backgroundImage: {
    width: wp('38%'),
    height: hp('23%'),
    alignContent: 'flex-end',
    alignSelf: 'flex-end',
    flexDirection: 'column',
    opacity: 0.3,
  },
  webBackgroundImage: {
    width: wp('38%'),
    height: hp('20%'),
    flexDirection: 'column',
    alignSelf: 'flex-end',
    opacity: 0.3,
  },
  shimmerCardStyle: {
    width: wp('90%'),
    height: hp('20%'),
    marginTop: wp('3%'),
    borderRadius: 10,
  },
  cashBackShimmerStyle: {
    width: wp('42%'),
    height: hp('3%'),
    borderRadius: 20,
  },
  cashSubBackShimmerStyle: {
    width: wp('30%'),
    height: hp('3%'),
    marginTop: wp('2%'),
    borderRadius: 20,
  },
  creditShimmerStyle: {
    width: wp('42%'),
    height: hp('2%'),
    borderRadius: 20,
  },
  creditSubShimmerStyle: {
    width: wp('28%'),
    height: hp('2%'),
    marginTop: wp('2%'),
    borderRadius: 20,
  },
  buttonShimmerStyle: {
    width: wp('47%'),
    height: hp('5%'),
    borderRadius: 10,
  },
});

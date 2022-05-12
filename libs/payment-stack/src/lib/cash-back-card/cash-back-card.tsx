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
  useLazyGetBankAccountsQuery,
  useLazyGetUPIAccountsQuery
} from '@zonofi/store';

export interface CashBackCardProps {
  cashBackReceived?: number;
  navigateToAddBankAccount: () => void;
}

export const CashBackCard: React.FC<CashBackCardProps> = ({
  cashBackReceived,
  navigateToAddBankAccount,
}) => {
  const [bankDetails, setBankDetails] = useState<BankAccount>();
  const [getBankAccount, getBankAccountResponse] = useLazyGetBankAccountsQuery();
  const [getUPIAccount, getUPIAccountResponse] = useLazyGetUPIAccountsQuery();

  const customerInviteData = getCustomerInvite(store.getState());
  const [canShowAddBankAccountCard, setCanShowAddBankAccountCard] = useState(true);

  //Yet to be implemented - DOnt have API
  const [upiDetails, setUPIdetails] = useState<BankAccount>();

  useEffect(() => {
    if (bankDetails || upiDetails) {
      setCanShowAddBankAccountCard(false);
    }
  }, [bankDetails, upiDetails]);

  useEffect(() => {
    if (customerInviteData && customerInviteData?.buyer) {
      getBankAccount({
        id: customerInviteData?.buyer?.workspaceId,
        isUsedForCashBack: true,
      });
      getUPIAccount({
        id: customerInviteData?.buyer?.workspaceId
      });
    }
  }, [customerInviteData]);
  
  useEffect(() => {
    if (
      getBankAccountResponse.isSuccess &&
      getBankAccountResponse.data &&
      getBankAccountResponse.data?.statusCode === 200 &&
      getBankAccountResponse.data?.bankAccounts?.length > 0
    ) {
      //considering buyer can have only one account
      setBankDetails(getBankAccountResponse?.data?.bankAccounts[0]);
    }
  }, [getBankAccountResponse]);

  useEffect(() => {
    if (
      getUPIAccountResponse.isSuccess &&
      getUPIAccountResponse.data &&
      getUPIAccountResponse.data?.statusCode === 200 &&
      getUPIAccountResponse.data?.bankAccounts?.length > 0
    ) {
      //considering buyer can have only one account
      setUPIdetails(getUPIAccountResponse?.data?.bankAccounts[0]);
    }
  }, [getUPIAccountResponse]);

  return (
    <ZCard style={styles.cardStyle}>
      {cashBackReceived || canShowAddBankAccountCard ? (
        <View style={styles.totView}>
          <View style={styles.columnLeft}>
            <View style={styles.spacingStyle}>
              {cashBackReceived ? (
                <Text style={styles.cashBackStyle}>
                  {Strings.HURREY} {Strings.RUPEE_SIGN}
                  {cashBackReceived} {Strings.CLAIMCASH_BACK}
                </Text>
              ): null}
            </View>
            <View style={styles.spacingStyle}>
              <Text style={styles.creditInfoStyle}>{Strings.ZONO_MONEY}</Text>
            </View>
            <View style={[styles.spacingStyle, styles.addSpacingStyle]}>
              {canShowAddBankAccountCard ? (
                <Button
                  variant={ButtonVariants.color_filled_action}
                  text={Strings.ADD_BANK_ACCOUNT.toLocaleUpperCase()}
                  onPress={navigateToAddBankAccount}
                  style={styles.addBankAccountButtonStyle}
                  textStyle={{
                    fontSize: 14,
                    fontFamily: fontConfig.default.mulishBold.fontFamily,
                    fontWeight: fontConfig.default.mulishBold.fontWeight,
                    textAlign: 'left',
                  }}
                />
              ) : null}
            </View>
          </View>
          <View style={[styles.columnRight, styles.totImgStyle]}>
            {isWeb() ? (
              <Image
                source={{
                  uri:
                    'https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/zonofi/campaign/image_36_3x-removebg-preview.png',
                }}
                style={styles.webBackgroundImage}
              />
            ) : (
              //@ts-ignore
              <Image
                source={{
                  uri:
                    'https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/zonofi/campaign/image_36_3x-removebg-preview.png',
                }}
                style={styles.backgroundImage}
              />
            )}
          </View>
        </View>
      ) : null}
    </ZCard>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    width: wp('90%'),
    marginTop: wp('3%'),
    backgroundColor: colors.addbankaccountCard.color,
    paddingHorizontal: wp('1.5%'),
    paddingTop: hp('2'),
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
  addSpacingStyle: {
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
    width: wp(40),
  },
  totView: { flexDirection: 'row', marginTop: hp(2) },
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
    fontSize: 23,
    alignSelf: 'flex-start',
    color: colors.text.dark,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    width: wp(70),
  },
  creditInfoStyle: {
    fontSize: 15,
    alignSelf: 'flex-start',
    width: wp(60),
    color: colors.text.dark,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  addBankAccountButtonStyle: {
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
    opacity: 0.1,
  },
  webBackgroundImage: {
    width: wp('35%'),
    height: hp('20%'),
    flexDirection: 'column',
    alignSelf: 'flex-end',
    opacity: 0.1,
    marginRight: wp('1.5%'),
  },
  shimmerCardStyle: {
    width: wp('90%'),
    height: hp('20%'),
    marginTop: wp('3%'),
    borderRadius: 10,
  },
  cashBackShimmerStyle: {
    borderRadius: 15,
    height: hp('3.5%'),
    marginBottom: hp(1),
    width: wp('45%'),
  },
  cashBackSubShimmerStyle: {
    borderRadius: 15,
    height: hp('3.5%'),
    width: wp('30%'),
  },
  creditShimmerStyle: {
    borderRadius: 10,
    height: hp('2%'),
    marginBottom: hp(1),
    width: wp('45%'),
  },
  creditSubShimmerStyle: {
    borderRadius: 10,
    height: hp('2%'),
    width: wp('28%'),
  },
});

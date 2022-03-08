import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
  PNGS,
} from '@zonofi/design-system';
import { isWeb, Strings } from '@zonofi/helpers';
import React, { useState , useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
} from 'react-native';
import { Button } from '@zonofi/design-system';
import { BankAccount, getCustomerInvite, store, useLazyGetBankAccountsQuery } from '@zonofi/store';

/* eslint-disable-next-line */

export interface AddBankAccountCardProps {}

export const AddBankAccountCard: React.FC<AddBankAccountCardProps> = ({}) => {

  const [getBankAccount, getBankAccountResponse] = useLazyGetBankAccountsQuery();
  const [bankDetails, setBankDetails] = useState<BankAccount>();
  const custInviteData = getCustomerInvite(store.getState());

  useEffect(() => {
    if (custInviteData && custInviteData?.buyer) {
      getBankAccount({id: custInviteData?.buyer?.workspaceId , isUsedForCashBack : true});
    }
  }, [custInviteData]);

  useEffect(() => {
    if(!getBankAccountResponse.isUninitialized && getBankAccountResponse.data){
      if(getBankAccountResponse.data?.statusCode == 200 
        && getBankAccountResponse.data?.bankAccounts?.length > 0){
        //considering buyer can have only one account
        setBankDetails(getBankAccountResponse?.data?.bankAccounts[0])
        console.log(bankDetails);

      }
    }
  }, [getBankAccountResponse])
  
  // Display this section only if there are no bankdetails assosciated
  return (
    bankDetails ? <View style={styles.container}>
      <ZCard style={styles.cardStyle}>
        <View style={styles.totView}>
          <View style={styles.columnLeft}>
            <View style={styles.spacingStyle}>
              <Text style={styles.cashBackStyle}>
                {Strings.CLAIM} 50 {Strings.CLAIMCASH_BACK}
              </Text>
            </View>
            <View style={styles.spacingStyle}>
              <Text style={styles.creditInfoStyle}>{Strings.CREDIT_INFO}</Text>
            </View>
            <View style={[styles.spacingStyle, styles.addspacingStyle]}>
              <Button
                variant={ButtonVariants.color_filled_action}
                text={Strings.ADD_BANKACCOUNT.toLocaleUpperCase()}
                onPress={() => console.log('Download App')}
                style={styles.addbankaccountButtonStyle}
                textStyle={styles.addbankaccountButtonTextStyle}
              />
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
    </View> : null
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
    marginTop: wp('3%'),
  },
  cardStyle: {
    backgroundColor: colors.addbankaccountCard.color,
    paddingHorizontal: wp('1.5%'),
    borderRadius: 10,
    paddingTop: hp('2%'),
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
    color: colors.downloadCardColor.buttonColor,
    width: wp('45%'),
    justifyContent: 'flex-start',
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 5,
  },
  addbankaccountButtonTextStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.mulishBold.fontFamily,
    fontWeight: fontConfig.default.mulishBold.fontWeight,
    textAlign: 'center',
  },
  totImgStyle: { alignContent: 'flex-end', justifyContent: 'flex-end' },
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
});

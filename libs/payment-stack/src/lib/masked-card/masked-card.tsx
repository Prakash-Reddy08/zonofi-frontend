import {
    ButtonVariants,
    colors,
    ZCard,
    fontConfig,
    GradientText,
    // SVGS,
    // PNGS,
  } from '@zonofi/design-system';
  import { isWeb,Strings } from '@zonofi/helpers';
  import React from 'react';
  import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from 'react-native-responsive-screen';
  import { View, Text, StyleSheet,TouchableOpacity, ImageBackground} from 'react-native';
  import { useGetInvoiceQuery } from '@zonofi/store';
  import { Button } from '@zonofi/design-system';
import { AddBankAccountCard } from '../addbankaccount-card/addbankaccount-card';
  
  /* eslint-disable-next-line */

  
  export interface MaskedCardProps {

  }
  
  export const MaskedCard: React.FC<MaskedCardProps> = (
    {

    }
  ) => {

    return (
      <View style={styles.container}>
        <ZCard style={styles.cardStyle}>
        <View style={{flexDirection:'row'}}>
        <View style={styles.columnLeft}>
        <AddBankAccountCard/>
          {/* <View style={styles.spacingStyle}>
            <Text style={styles.cashBackStyle}>
                {Strings.CLAIM} {" "}50{" "} {Strings.CLAIMCASH_BACK}
            </Text>
          </View>
          <View style={styles.spacingStyle}>
          <Text style={styles.creditInfoStyle}>
            {Strings.CREDIT_INFO}
            </Text>
          </View>
          <View style={[styles.spacingStyle,styles.addspacingStyle]}>
          <Button
            variant={ButtonVariants.color_filled_action}
            text={Strings.ADD_BANKACCOUNT.toLocaleUpperCase()}
            onPress={() => console.log('Download App')}
            style={styles.addbankaccountButtonStyle}
            textStyle={styles.addbankaccountButtonTextStyle}
          />
          </View> */}
        </View>
        <View style={{paddingTop:'15%',alignContent:'flex-end',paddingLeft:wp('6%')}}>          
          <ImageBackground source={require('../libs/design-system/src/lib/assets/pngs/background.png')} style={styles.backgroundImage}>
          </ImageBackground>
          </View>

          </View>
        </ZCard>
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    container: {
      width: wp('90%'),
      marginTop:wp('3%'),
      opacity:0.8
    },
    cardStyle: {
      backgroundColor: colors.zonoWhite.opacity50,
      paddingVertical: hp('3%'),
      paddingHorizontal: wp('1.5%'),
      borderRadius: 10,
      paddingBottom: hp('0%'),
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
    outstandingBalanceStyle: {
      fontFamily: fontConfig.default.circularStdRegular.fontFamily,
      fontWeight: fontConfig.default.circularStdRegular.fontWeight,
      color: colors.zonoWhite.color,
      fontSize: 25,
    },
    messageStyle: {
      color: colors.zonoWhite.color,
      fontSize: 16,
      paddingTop: hp('5%'),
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
      color: 'red',
      textAlign: 'right',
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
    columnLeft: { flexDirection: 'column', width: wp('50%'),paddingLeft:wp('3%') },
    columnRight: {
      flexDirection: 'column',
      alignContent: 'flex-end',
    },
    overdueSectionStyle: { paddingVertical: hp('2%') },
    textStyle: {
      marginTop: wp('3%'),
      flex: 1,
      fontSize: 20,
      fontFamily: fontConfig.default.circularStdRegular.fontFamily,
      fontWeight: fontConfig.default.circularStdRegular.fontWeight,
      color: colors.zonoWhite.color,
      alignSelf: 'flex-start',
      paddingBottom: wp('1%'),
      // marginHorizontal:wp('10%'),
      // paddingLeft:wp('5%')
    },
    HDivider: {
      backgroundColor: colors.darkGreyBorderColor.color,
      borderColor: colors.darkGreyBorderColor.color,
      width: wp('85%'),
      marginVertical: hp('0.5%'),
      height: 1,
      borderWidth: 0.5,
      // alignSelf: 'center',
      justifyContent: 'flex-start',
      paddingLeft: wp('10%'),
    },
    DividerPadding: {
      paddingTop: hp('1.5%'),
      paddingBottom: hp('1.5%'),
    },
    cashBackStyle:{
        fontSize:24,
        alignSelf:'flex-start',
        color:colors.text.dark,
        fontFamily:fontConfig.default.circularStdBold.fontFamily,
        fontWeight:fontConfig.default.circularStdBold.fontWeight
    },
    creditInfoStyle:{
        fontSize:16,
        alignSelf:'flex-start',
        color:colors.text.dark,
        fontFamily:fontConfig.default.circularStdRegular.fontFamily,
        fontWeight:fontConfig.default.circularStdRegular.fontWeight

    },
    addbankaccountButtonStyle:{
        color:colors.downloadCardColor.buttonColor,
        width:wp('45%'),
        justifyContent:'flex-start',
        paddingVertical: hp('2%'),
        paddingHorizontal: wp('2%'),
        borderRadius:5
    },
    addbankaccountButtonTextStyle:{
        fontSize:14,
        fontFamily:fontConfig.default.mulishBold.fontFamily,
        fontWeight:fontConfig.default.mulishBold.fontWeight,
        textAlign:'center'
    },
    backgroundImage: {
      width:130,
      height:160,
      alignContent:'flex-end',
      flex:2,
      flexDirection:'column',
      opacity:0.1

    }

  });
  
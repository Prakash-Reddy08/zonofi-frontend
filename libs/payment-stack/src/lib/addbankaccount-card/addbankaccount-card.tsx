import {
    ButtonVariants,
    colors,
    ZCard,
    fontConfig,
    GradientText,
    PNGS,
    // SVGS,
    // PNGS,
  } from '@zonofi/design-system';
  import { isWeb,Strings } from '@zonofi/helpers';
  import React from 'react';
  import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from 'react-native-responsive-screen';
  import { View, Text, StyleSheet,TouchableOpacity, ImageBackground,Image} from 'react-native';
  import { useGetInvoiceQuery } from '@zonofi/store';
  import { Button } from '@zonofi/design-system';
// import { MaskedCard } from '@zonofi/payment-stack';
  
  /* eslint-disable-next-line */

  
  export interface AddBankAccountCardProps {

  }
  
  export const AddBankAccountCard: React.FC<AddBankAccountCardProps> = (
    {

    }
  ) => {

    return (
      <View style={styles.container}>
        {/* <MaskedCard> */}
        <ZCard style={styles.cardStyle}>
        <View style={{flexDirection:'row'}}>
        <View style={styles.columnLeft}>
          <View style={styles.spacingStyle}>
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
          </View>
        </View>
        <View style={{alignContent:'flex-end',justifyContent:'flex-end'}}>         
        {isWeb() ? (
                // <img src={PNGS.BackGround} height={205} />
                <Image source={{uri:'https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/zonofi/campaign/image+36%403x.png'}} style={styles.webBackgroundImage}/>
              ) : (
                //@ts-ignore
                // <SVGS.GoaTripWeb  height={305} width={350}/>
                // <Image source={require('../libs/design-system/src/lib/assets/pngs/background.png')} style={styles.backgroundImage}/>  
                <Image source={{uri:'https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/zonofi/campaign/image+36%403x.png'}} style={[styles.backgroundImage]}/>
              )} 
          {/* <ImageBackground source={require('../libs/design-system/src/lib/assets/pngs/background.png')} style={styles.backgroundImage}>
          </ImageBackground> */}
      </View>

          </View>
        </ZCard>
      {/* </MaskedCard> */}
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    container: {
      width: wp('90%'),
      marginTop:wp('3%'),
      // opacity:0.5
    },
    cardStyle: {
      backgroundColor: colors.addbankaccountCard.color,
      paddingVertical: hp('3%'),
      paddingHorizontal: wp('1.5%'),
      borderRadius: 10,
      // paddingBottom: hp('2%'),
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
      
      width:155,
      height:160,
      // width:wp('38%'),
      // height:hp('20%'),
      alignContent:'flex-end',
      flex:2,
      flexDirection:'column',
      opacity:0.3,

    },
    webBackgroundImage: {
      width:140,
      height:160,
      // width:wp('38%'),
      // height:hp('20%'),
      // alignContent:'flex-end',
      // flex:2,
      flexDirection:'column',
      opacity:0.3,
      // paddingBottom:hp('25%'),
      marginTop:hp('6%')
      // paddingTop:hp('25%')


    }

  });
  
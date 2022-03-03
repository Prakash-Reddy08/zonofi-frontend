import {
    ButtonVariants,
    colors,
    ZCard,
    fontConfig,
    GradientText,
    SVGS,
    ProgressBar,
    PNGS,
  } from '@zonofi/design-system';
  import { isWeb,Strings } from '@zonofi/helpers';
  import React from 'react';
  import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from 'react-native-responsive-screen';
  import { View, Text, StyleSheet,TouchableOpacity,Image } from 'react-native';
  import { useGetInvoiceQuery } from '@zonofi/store';
  import { Button } from '@zonofi/design-system';
  
  /* eslint-disable-next-line */

  
  export interface TripCardProps {

  }
  
  export const TripCard: React.FC<TripCardProps> = (
    {

    }
  ) => {

    return (
      <View style={styles.container}>
        <ZCard style={styles.cardStyle}>
        <View style={styles.imgStyle}>
        {isWeb() ? (
                // <img src={PNGS.GoaTrip} style={{width:wp('90%'),height:hp('30%')}}/>
                <Image source={{uri:'https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/zonofi/campaign/Rectangle+104%403x.png'}} style={{width:wp('90%'),height:hp('28%'),borderRadius:10}}/>
              ) : (
                //@ts-ignore
                // <SVGS.GoaTripWeb  height={305} width={350}/>
                // <Image source={require('../libs/design-system/src/lib/assets/pngs/goatrip.png')} style={{width:wp('90%')}}/>  
                <Image source={{uri:'https://zono-media-public.s3.ap-south-1.amazonaws.com/zonofi/campaign/Rectangle+104%403x.png'}} style={{width:wp('90%'),height:hp('28%'),borderRadius:10}}/>
                // <PNGS.GoaTrip/>
              )}
        </View>
        <View style={styles.progressbarStyle}>
        <Text style={styles.textStyle}> {Strings.YOU_ARE}{" "}{Strings.TRIP}</Text>
              <ProgressBar
                colors={[
                  colors.textLinearGradientColor.firstColor,
                  colors.textLinearGradientColor.secondColor,
                  colors.textLinearGradientColor.thirdColor,
                ]}
                progress={'50%'}
              />
        </View>
        </ZCard>
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    container: {
      width: wp('90%'),
      marginTop:wp('3%'),
      paddingBottom:hp('2%'),
    },
    cardStyle: {
      backgroundColor: colors.lightvioletLineargradient.secondcolor,
      // paddingVertical: hp('3%'),
      // paddingHorizontal: wp('1.5%'),
      borderRadius: 22,
      paddingBottom: hp('3%'),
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
    columnLeft: { flexDirection: 'column', width: wp('50%') },
    columnRight: {
      flexDirection: 'column',
      alignContent: 'flex-end',
    },
    overdueSectionStyle: { paddingVertical: hp('2%') },
    textStyle: {
      fontSize: 14,
      fontFamily: fontConfig.default.circularStdRegular.fontFamily,
      fontWeight: fontConfig.default.circularStdRegular.fontWeight,
      color: colors.zonoWhite.color,
      lineHeight: 18,
      paddingVertical: hp('1%'),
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
    cashStyle:{
        fontSize:36,
        alignSelf:'center',
        color:colors.downloadCardColor.cashColor,
        fontFamily:fontConfig.default.circularStdBold.fontFamily,
        fontWeight:fontConfig.default.circularStdBold.fontWeight
    },
    coinsAddedStyle:{
        fontSize:18,
        alignSelf:'center',
        color:colors.downloadCardColor.cashColor,
        fontFamily:fontConfig.default.circularStdRegular.fontFamily,
        fontWeight:fontConfig.default.circularStdRegular.fontWeight

    },
    downloadButtonStyle:{
        color:colors.downloadCardColor.buttonColor,
        width:wp('22%'),
        alignSelf:'center',
        paddingVertical: hp('2%'),
        paddingHorizontal: wp('2%'),
        borderRadius:5
    },
    downloadButtonTextStyle:{
        fontSize:14,
        fontFamily:fontConfig.default.mulishBold.fontFamily,
        fontWeight:fontConfig.default.mulishBold.fontWeight
    },
    imgStyle:{
      justifyContent:'flex-start',
      alignItems:'center'
    },
    progressbarStyle:{
      paddingLeft:wp('5%'),
      paddingRight:wp('5%')
    }

  });
  
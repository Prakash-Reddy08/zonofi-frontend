import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ROUTES, Strings } from '@zonofi/helpers';
import {
  cacheKeys,
  RootState,
  useCreateUserMutation,
  userApi,
  zonoApi,
} from '@zonofi/store';
import { useDispatch, useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import { colors, fontConfig, GradientText, SVGS } from '@zonofi/design-system';
import { OtpCardForm } from '@zonofi/auth-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

interface OtpScreen {}

export const OtpScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  const navigateToLoginScreen = () => {
    navigation.navigate(ROUTES.LOGIN_SCREEN);
  };

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ flex: 1, alignItems: 'center' }}
    >
      <View style={styles.logoContainer}>
        <View style={styles.rectangle}>
          <SVGS.ZonoFiLogo height={47} width={45} />
        </View>
        {/* <View style={styles.logoTextRow}> */}
        <Text style={styles.logoText}>
          {Strings.ZONOFI.toLocaleUpperCase()}
        </Text>
        {/* </View> */}
      </View>

      <View style={styles.gradientTextStyle}>
        <GradientText
          colors={[
            colors.textLinearGradientColor.firstColor,
            colors.textLinearGradientColor.secondColor,
            colors.textLinearGradientColor.thirdColor,
          ]}
          size={23}
          textStyle={{
            fontFamily: fontConfig.default.circularStdRegular.fontFamily,
          }}
        >
          Maxima Electrical Distributors
        </GradientText>
      </View>
      <OtpCardForm
        mobileNumber={route.params.mobileNumber}
        otpCode={route.params.otp}
        navigateToLoginScreen={navigateToLoginScreen}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    margin: wp('5%'),
    paddingHorizontal: wp('7%'),
    paddingBottom: hp('6%'),
    color: colors.cardColor.color,
  },
  buttonContainer: {
    paddingTop: hp('3%'),
    marginBottom: hp('3%'),
  },
  prefixTextStlye: { color: colors.zonoWhite.color, textAlign: 'center' },
  inputTextStyle: {
    color: colors.zonoWhite.color,
    textAlign: 'center',
    alignSelf: 'center',
  },
  textStyle: {
    color: colors.zono50OpacityWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    textAlign: 'center',
  },
  containerBox: {
    margin: wp('1%'),
    paddingHorizontal: wp('5%'),
    paddingBottom: hp('7%'),
    color: colors.zono50OpacityWhite.color,
  },
  mobileStyle: {
    fontSize: 20,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    paddingLeft: 20,
    justifyContent: 'space-between',
    textAlignVertical: 'center',
  },
  timeStyle: {
    fontSize: 14,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
  buttonStyle: {
    color: colors.buttoncolor.green,
    textAlign: 'center',
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'flex-end',
    borderRadius: 16,
    height: 35,
    alignItems: 'flex-end',
    paddingRight: 70,
    fontFamily: 'Circular Std',
  },
  otpButtonStyle: { width: 364, height: 58 },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // flex: 1,
    marginTop: hp('10%'),
    marginBottom: hp('4%'),
    color: colors.blackLinearGradient.secondcolor,
    // width:'100%',
    // height:'80%',
    // color: colors.zonoRosePink.color,
    // width:wp('10'),
    // height:hp('10')
  },
  logoText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 18,
    justifyContent: 'center',
    letterSpacing: 3,
    marginLeft: wp(2),
  },

  rectangle: {
    height: 44,
    width: 44,
    backgroundColor: colors.blackLinearGradient.secondcolor,
    // position: 'absolute',
    // zIndex: 99,
    // top: '3%',
    // left: '37%',
    borderRadius: 10,
  },
  zButtonStyle: {
    flex: 1,
    paddingRight: 3,
    paddingLeft: 3,
    height: 100,
  },
  logoStyle: {
    alignSelf: 'center',
    paddingTop: 5,
  },
  gradientTextStyle: {
    flexDirection: 'column-reverse',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp(3),
  },
  confirmationTextStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
    paddingRight: 12,
  },
  buttonContentStyle: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 10,
    paddingTop: 5,
    paddingLeft: 48,
    flexDirection: 'row',
  },
  editButtonStyle: {
    backgroundColor: colors.buttoncolor.green,
    paddingVertical: 4,
    borderRadius: 4,
    paddingTop: 3,
    paddingBottom: 3,
    paddingLeft: 8,
    paddingRight: 8,
    justifyContent: 'space-between',
    alignSelf: 'auto',
    marginRight: 80,
    position: 'absolute',
    // left:10,
    bottom: 0,
    right: 0,
    flexDirection: 'row',
    // width:4
  },
  codeTextStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
    paddingRight: 12,
  },
  ZButtonAlignStyle: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
    paddingRight: 40,
    paddingLeft: 40,
    alignContent: 'center',
  },
  timeAlignStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 10,
    paddingHorizontal: 5,
  },
  otpExpireStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 12,
    paddingBottom: 150,
  },
});

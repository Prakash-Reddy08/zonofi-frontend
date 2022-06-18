import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView, StyleSheet, View, Text, Linking } from 'react-native';
import {
  CheckIn,
  Collect,
  LoginForm,
  SelectRoute,
} from '@zonofi/field-collection-auth-stack';
import {
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  SVGS,
  ZonoLogo,
} from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
}) => {
  const navigateToOtpScreen = (otp: string, mobileNumber: string) => {
    navigation.navigate(FIELD_COLLECTION_ROUTES.OTP_SCREEN, {
      otp: otp,
      mobileNumber: mobileNumber,
    });
  };

  const navigateToOtpLockScreen = () => {
    navigation.navigate('OneTimePasswordLockScreen');
  };

  return (
    <LinearBackgroundWrapper>
      <CheckIn />
      {/* <ScrollView style={styles.container}>
        <View style={styles.logoContainer}>
          <ZonoLogo align="fieldCollectionColumn" />
        </View>

        <LoginForm
          navigateToOtpScreen={(otp, mobileNumber) =>
            navigateToOtpScreen(otp, mobileNumber)
          }
          navigateToOtpLockScreen={navigateToOtpLockScreen}
        />
      </ScrollView> */}
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp('15%'),
    marginBottom: hp('4%'),
    color: colors.blackLinearGradient.secondcolor,
  },
  logoText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 18,
    justifyContent: 'center',
    letterSpacing: 3,
    paddingTop: hp('1%'),
  },

  rectangle: {
    height: 103,
    width: 103,
    backgroundColor: colors.blackLinearGradient.secondcolor,
    borderRadius: 33,
  },
  container: { flex: 1, width: '100%' },
});

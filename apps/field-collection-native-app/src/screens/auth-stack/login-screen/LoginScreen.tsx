import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView, StyleSheet, View, Text, Linking } from 'react-native';
import { LoginForm } from '@zonofi/field-collection-auth-stack';
import {
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  SVGS,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { GradientView } from '@zonofi/field-collection-design-system';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
}) => {
  const navigateToOtpScreen = (mobileNumber: string) => {
    navigation.navigate(FIELD_COLLECTION_ROUTES.OTP_SCREEN, {
      mobileNumber: mobileNumber,
    });
  };

  const navigateToOtpLockScreen = () => {
    navigation.navigate('OneTimePasswordLockScreen');
  };

  return (
    <GradientView>
      <View style={styles.logoContainer}>
        <ZonoLogo align="fieldCollectionColumn" />
      </View>

      <LoginForm
        navigateToOtpScreen={(mobileNumber) =>
          navigateToOtpScreen(mobileNumber)
        }
        navigateToOtpLockScreen={navigateToOtpLockScreen}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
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
});

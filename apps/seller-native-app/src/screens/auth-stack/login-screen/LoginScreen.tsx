import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ZonoLogo } from '@zonofi/design-system';
import { colors, GradientView } from '@zonofi/seller-app-design-system';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/helpers';
import { LoginForm } from '@zonofi/seller-auth-stack';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
}) => {
  const navigateToOtpScreen = (mobileNumber: string) => {
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.OTP_SCREEN, {
      mobileNumber: mobileNumber,
    });
  };

  return (
    <GradientView>
      <View style={styles.logoContainer}>
        <ZonoLogo align={'sellerApp'} />
        <Text style={styles.logoText}>{Strings.ZONO}</Text>
      </View>
      <LoginForm
        navigateToOtpScreen={(mobileNumber) =>
          navigateToOtpScreen(mobileNumber)
        }
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.backgroundLinearGradient.secondColor,
  },
  logoText: {
    fontSize: 60,
    fontWeight: '100',
    fontFamily: 'FiraSans-Regular',
    color: colors.white.color,
    marginTop: hp(-4),
  },
});

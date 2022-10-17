import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ZonoLogo } from '@zonofi/zono-money-design-system';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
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
  },
  logoText: {
    ...fontConfig.default.regular,
    fontSize: 60,
    color: colors.white.color,
    marginTop: hp(-4),
  },
});

import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React, {  } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Strings } from '@zonofi/helpers';
import { LoginForm } from '@zonofi/auth-stack';
import { colors, fontConfig, SVGS } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
}) => {
  // const [createUser, result] = useCreateUserMutation({
  //   fixedCacheKey: cacheKeys.USER_AUTH,
  // });

  const navigateToOtpScreen = (otp: string, mobileNumber: string) => {
    navigation.navigate('OtpScreen', {
      otp: otp,
      mobileNumber: mobileNumber,
    });
  };

  const navigateToOtpLockScreen = () => {
    navigation.navigate('OneTimePasswordLockScreen');
  };
  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container}>
        <View style={styles.logoContainer}>
          <View style={styles.rectangle}>
            <SVGS.ZonoFiLogo />
          </View>
          <Text style={styles.logoText}>
            {Strings.ZONOFI.toLocaleUpperCase()}
          </Text>
        </View>

        <LoginForm
          navigateToOtpScreen={(otp, mobileNumber) =>
            navigateToOtpScreen(otp, mobileNumber)
          }
          navigateToOtpLockScreen={navigateToOtpLockScreen}
        />
      </ScrollView>
    </LinearGradient>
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
  container:{ flex: 1, width: '100%' }
});

import { LoginForm } from '@zonofi/auth-stack';
import { colors, ZonoLogo } from '@zonofi/design-system';
import { WEBROUTES } from '@zonofi/helpers';
import React from 'react';
import { ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useNavigate } from 'react-router-dom';

interface LoginScreenProps {}

export const LoginScreen: React.FC<LoginScreenProps> = () => {
  const navigate = useNavigate();

  const navigateToOtpScreen = (otp: string, mobileNumber: string) => {
    navigate(`${WEBROUTES.OTP_SCREEN}/${mobileNumber}`);
  };

  const navigateToOtpLockScreen = () => {
    navigate(`${WEBROUTES.OTP_LOCK_SCREEN}`)
  }
  return (
    
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp(100) }}
    >
      {/* <ScrollView> */}
      <ZonoLogo align="column" />
      <LoginForm
        navigateToOtpScreen={(otp, mobileNumber) => {
          navigateToOtpScreen(otp, mobileNumber);
        }}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
      />
      {/* </ScrollView> */}
    </LinearGradient>
  );
};

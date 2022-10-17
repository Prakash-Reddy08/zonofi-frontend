import { LoginForm } from '@zonofi/zono-money-auth-stack';
import {
  LinearBackgroundWrapper,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginScreenProps {}

export const LoginScreen: React.FC<LoginScreenProps> = () => {
  const navigate = useNavigate();

  const navigateToOtpScreen = (otp: string, mobileNumber: string) => {
    navigate(`${WEBROUTES.OTP_SCREEN}/${mobileNumber}`);
  };

  const navigateToOtpLockScreen = () => {
    navigate(`${WEBROUTES.OTP_LOCK_SCREEN}`);
  };
  return (
    <LinearBackgroundWrapper headerShown={false}>
      {/* <ScrollView> */}
      <ZonoLogo align="column" />
      <LoginForm
        navigateToOtpScreen={(otp, mobileNumber) => {
          navigateToOtpScreen(otp, mobileNumber);
        }}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
      />
      {/* </ScrollView> */}
    </LinearBackgroundWrapper>
  );
};

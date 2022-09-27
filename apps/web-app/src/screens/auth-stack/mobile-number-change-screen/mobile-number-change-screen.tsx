import { MobileNumberChange } from '@zonofi/zono-money-auth-stack';
import {
  LinearBackgroundWrapper,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export const MobileNumberChangeScreen: React.FC = () => {
  const navigate = useNavigate();

  const navigateToOtpScreen = (otp: string, mobileNumber: string) => {
    navigate(`${WEBROUTES.OTP_SCREEN}/${mobileNumber}`);
  };

  const navigateToOtpLockScreen = () => {
    navigate(`${WEBROUTES.OTP_LOCK_SCREEN}`);
  };

  return (
    <LinearBackgroundWrapper headerShown={false}>
      <ZonoLogo align="column" />
      <MobileNumberChange
        navigateToOtpScreen={(otp, mobileNumber) => {
          navigateToOtpScreen(otp, mobileNumber);
        }}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
      />
    </LinearBackgroundWrapper>
  );
};

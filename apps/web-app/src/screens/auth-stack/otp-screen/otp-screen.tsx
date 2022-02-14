import { LoginForm, OtpCardForm } from '@zonofi/auth-stack';
import { colors, ZonoLogo } from '@zonofi/design-system';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { getOtp, store } from '@zonofi/store';

interface OtpScreenProps {}

export const OtpScreen: React.FC<OtpScreenProps> = () => {
  const navigateToLoginScreen = () => {};
  const params = useParams();
  const { mobileNumber } = params;
  const otp = getOtp(store.getState())

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp(100) }}
    >
      <ZonoLogo align="row" />
      <OtpCardForm
        mobileNumber={mobileNumber ? mobileNumber : ''}
        navigateToLoginScreen={() => {
          navigateToLoginScreen();
        }}
        otpCode={otp ? otp : ''}
      />
    </LinearGradient>
  );
};

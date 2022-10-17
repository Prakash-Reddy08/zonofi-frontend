import React from 'react';
import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import { ROUTES } from '@zonofi/zono-money-helpers';
import {
  LinearBackgroundWrapper,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import { OtpCardForm } from '@zonofi/field-collection-auth-stack';
import { GradientView } from '@zonofi/field-collection-design-system';

interface OtpScreen {}

export const OtpScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  const navigateToOtpLockScreen = () => {
    navigation.navigate(ROUTES.OTP_LOCK_SCREEN);
  };
  const navigateToHomeScreen = () => {
    navigation.navigate(ROUTES.HOMESTACK, {
      screen: ROUTES.HOME_SCREEN,
    });
  };
  return (
    <GradientView>
      <ZonoLogo align="fieldCollectionRow" />
      <OtpCardForm
        mobileNumber={route?.params?.mobileNumber}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
        navigateToHomeScreen={navigateToHomeScreen}
      />
    </GradientView>
  );
};

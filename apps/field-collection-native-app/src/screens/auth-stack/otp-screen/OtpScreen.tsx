import React from 'react';
import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import { ROUTES } from '@zonofi/helpers';
import { LinearBackgroundWrapper, ZonoLogo } from '@zonofi/design-system';
import { OtpCardForm } from '@zonofi/field-collection-auth-stack';

interface OtpScreen {}

export const OtpScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  const navigateToMobileNumberChangeScreen = () => {
    navigation.navigate(ROUTES.MOBILE_NUMBER_CHANGE_SCREEN);
  };
  const navigateToOtpLockScreen = () => {
    navigation.navigate(ROUTES.OTP_LOCK_SCREEN);
  };
  const navigateToHomeScreen = () => {
    navigation.navigate(ROUTES.HOMESTACK, {
      screen: ROUTES.HOME_SCREEN
    })
  };
  console.log(route?.params?.mobileNumber, 'route?.params?.mobileNumber')
  return (
    <LinearBackgroundWrapper headerShown={false}>
      <ZonoLogo align="fieldCollectionRow" />
      <OtpCardForm
        mobileNumber={route?.params?.mobileNumber}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
        navigateToHomeScreen ={navigateToHomeScreen}
      />
    </LinearBackgroundWrapper>
  );
};

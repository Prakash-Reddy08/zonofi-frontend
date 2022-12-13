import React from 'react';
import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import { ZonoLogo } from '@zonofi/zono-money-design-system';
import { GradientView } from '@zonofi/seller-design-system';
import { OtpForm } from '@zonofi/seller-auth-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { useGetTeamInviteQuery } from '@zonofi/seller-rtk-store';

interface OtpScreen {}

export const OtpScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  // const navigateToHomeScreen = () => {
  //   navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOMESTACK, {
  //     screen: SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN,
  //   });
  // };

  return (
    <GradientView>
      <ZonoLogo align="latest" />
      <OtpForm
        mobileNumber={route?.params?.mobileNumber}
        // navigateToHomeScreen={navigateToHomeScreen}
      />
    </GradientView>
  );
};

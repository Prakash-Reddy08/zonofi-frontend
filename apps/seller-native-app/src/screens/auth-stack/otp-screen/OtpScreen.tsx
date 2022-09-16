import React from 'react';
import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import { ZonoLogo } from '@zonofi/design-system';
import { GradientView } from '@zonofi/seller-app-design-system';
import { OtpForm } from '@zonofi/seller-auth-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/helpers';

interface OtpScreen {}

export const OtpScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  return (
    <GradientView>
      <ZonoLogo align="sellerApp" />
      <OtpForm
        mobileNumber={route?.params?.mobileNumber}
        navigateToHomeScreen={() => {}}
      />
    </GradientView>
  );
};

import React from 'react';
import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import { ZonoLogo } from '@zonofi/zono-money-design-system';
import { GradientView } from '@zonofi/seller-design-system';
import { OtpForm } from '@zonofi/seller-auth-stack';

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

import React from 'react';
import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import { TouchableOpacity, Text } from 'react-native';
import { ZonoLogo } from '@zonofi/design-system';
import { GradientView } from '@zonofi/seller-app-design-system';
import { OtpForm } from '@zonofi/seller-auth-stack';

interface OtpScreen {}

export const OtpScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  return (
    <GradientView>
      <ZonoLogo align="sellerApp" />
      <OtpForm mobileNumber={'1234567980'} />
    </GradientView>
  );
};

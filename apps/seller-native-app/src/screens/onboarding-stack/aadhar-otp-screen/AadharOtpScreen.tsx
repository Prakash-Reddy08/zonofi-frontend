import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { StyleSheet } from 'react-native';
import { AadharOtpForm } from '@zonofi/seller-onboarding-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const AadharOtpScreen: React.FC<
  OnboardingStackNavProps<'AadharOtpScreen'>
> = ({ navigation, route }) => {
  const navigateToNextStep = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.KYC_STEPS_SCREEN);
  };
  return (
    <GradientView>
      <AadharOtpForm navigateToNextStep={navigateToNextStep} />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { StyleSheet } from 'react-native';
import { FirmLocationMap } from '@zonofi/seller-onboarding-stack';

export const FirmLocationScreen: React.FC<
  OnboardingStackNavProps<'FirmLocationScreen'>
> = ({ navigation, route }) => {
  return (
    <GradientView>
      <FirmLocationMap />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

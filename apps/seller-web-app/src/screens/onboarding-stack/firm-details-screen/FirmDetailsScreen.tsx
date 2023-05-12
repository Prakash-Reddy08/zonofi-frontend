import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigator';
import React from 'react';
import { FirmCreationSteps } from '@zonofi/seller-onboarding-stack';

export const FirmDetailsScreen: React.FC<
  OnboardingStackNavProps<'firmDetails'>
> = () => {
  return (
    <PatternedBackdrop>
      <FirmCreationSteps />
    </PatternedBackdrop>
  );
};

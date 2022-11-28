import React, { useState } from 'react';
import { OnboardingStackNavProps } from '../../../navigation';
import { StyleSheet } from 'react-native';
import { GradientView } from '@zonofi/shared';
import {
  BusinessDetails,
  KycSteps,
  AadharCardDetails,
  BankDetails,
  KycDetailsConfirmation,
} from '@zonofi/seller-onboarding-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const KycStepsScreen: React.FC<
  OnboardingStackNavProps<'KycStepsScreen'>
> = ({ navigation, route }) => {
  const [currentStep, setCurrentStep] = useState(3);
  const navigateToAadharOtpScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.AADHAR_OTP_SCREEN);
    setCurrentStep(currentStep + 1);
  };

  const navigateToFindIfsc = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.FIND_IFSC_SCREEN);
  };

  const renderStepScreen = (step: number) => {
    switch (step) {
      case 0:
        return (
          <BusinessDetails
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
          />
        );
      case 1:
        return <AadharCardDetails navigate={navigateToAadharOtpScreen} />;
      case 2:
        return (
          <BankDetails
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            navigate={navigateToFindIfsc}
          />
        );
      default:
        return (
          <KycDetailsConfirmation
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
          />
        );
    }
  };

  return (
    <GradientView>
      <KycSteps currentStep={currentStep} />
      {renderStepScreen(currentStep)}
    </GradientView>
  );
};

const styles = StyleSheet.create({});

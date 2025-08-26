import React from 'react';
import './signup-onboarding-screen.scss';
import {
  AgentReadyModal,
  MobileWhatsappSimulator,
  WelcomeModal,
} from '@zonofi/gandalf-components';
import { useSignupOnboardingScreen } from '@zonofi/gandalf-utilities';

export const SignupOnboardingScreen: React.FC = () => {
  const {
    navigateToLaunchScreen,
    navigateToRetrainScreen,
    showAgentReadyModal,
    showOnboardingDialog,
    showWelcomeModal,
    testAIAgent,
    viewSampleFile,
  } = useSignupOnboardingScreen();

  return (
    <div className="signup-onboarding-screen">
      <MobileWhatsappSimulator
        navigateToLaunchScreen={navigateToLaunchScreen}
        navigateToRetrainScreen={navigateToRetrainScreen}
        noFrame={true}
        viewSampleFile={viewSampleFile}
      />
      {showOnboardingDialog && <WelcomeModal open={showWelcomeModal} />}
      {showOnboardingDialog && (
        <AgentReadyModal onClose={testAIAgent} open={showAgentReadyModal} />
      )}
    </div>
  );
};

import React from 'react';
import './signup-onboarding-screen.scss';
import {
  AgentReadyModal,
  ConfirmationModal,
  MobileWhatsappSimulator,
  WelcomeModal,
} from '@zonofi/gandalf-components';
import { useSignupOnboardingScreen } from '@zonofi/gandalf-utilities';

export const SignupOnboardingScreen: React.FC = () => {
  const {
    closeConfirmationModal,
    navigateToLaunchScreen,
    navigateToRetrainScreen,
    navigateToSignupHome,
    openConfirmationModal,
    showAgentReadyModal,
    showConfirmationModal,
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
        openConfirmationModal={openConfirmationModal}
        viewSampleFile={viewSampleFile}
      />
      {showOnboardingDialog && <WelcomeModal open={showWelcomeModal} />}
      {showOnboardingDialog && (
        <AgentReadyModal onClose={testAIAgent} open={showAgentReadyModal} />
      )}
      {showConfirmationModal && (
        <ConfirmationModal
          open={true}
          onExitClick={navigateToSignupHome}
          onContinueClick={closeConfirmationModal}
        />
      )}
    </div>
  );
};

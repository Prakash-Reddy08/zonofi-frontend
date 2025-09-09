import React from 'react';
import './signup-onboarding-screen.scss';
import {
  AgentReadyModal,
  ConfirmationModal,
  SimulatorScreenEnum,
  WelcomeModal,
  ZonoMoneySimulator,
} from '@zonofi/gandalf-components';
import { MobileWhatsappSimulator } from '@zonofi/gandalf-components';
import { useSignupOnboardingScreen } from '@zonofi/gandalf-utilities';

export const SignupOnboardingScreen: React.FC = () => {
  const {
    changeToZonoMoneySimulator,
    closeConfirmationModal,
    navigateToLaunchScreen,
    navigateToRetrainScreen,
    navigateToSignupHome,
    openConfirmationModal,
    setSimulatorScreen,
    showAgentReadyModal,
    showConfirmationModal,
    showErrorStrip,
    showOnboardingDialog,
    showWelcomeModal,
    simulatorScreen,
    testAIAgent,
    viewSampleFile,
    zonoMoneyUrl,
  } = useSignupOnboardingScreen();

  const renderSimulator = () => {
    switch (simulatorScreen) {
      case SimulatorScreenEnum.WHATSAPP:
        return (
          <MobileWhatsappSimulator
            changeToZonoMoneySimulator={changeToZonoMoneySimulator}
            navigateToLaunchScreen={navigateToLaunchScreen}
            navigateToRetrainScreen={navigateToRetrainScreen}
            noFrame={true}
            openConfirmationModal={openConfirmationModal}
            showErrorStrip={showErrorStrip}
            viewSampleFile={viewSampleFile}
          />
        );
      case SimulatorScreenEnum.ZONOMONEY:
        return (
          <ZonoMoneySimulator
            onClose={() => {
              setSimulatorScreen(SimulatorScreenEnum.WHATSAPP);
            }}
            zonoMoneyUrl={zonoMoneyUrl}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="signup-onboarding-screen">
      {renderSimulator()}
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

import React from 'react';
import './signup-onboarding-screen.scss';
import {
  AgentReadyModal,
  ConfirmationModal,
  SimulatorScreenEnum,
  WelcomeModal,
  ZonoMoneySimulator,
} from '@zonofi/gandalf-components';
import { MobileWhatsappSimulator } from '@zonofi/simulator';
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

  return (
    <div className="signup-onboarding-screen">
      <MobileWhatsappSimulator
        changeToZonoMoneySimulator={changeToZonoMoneySimulator}
        navigateToLaunchScreen={navigateToLaunchScreen}
        navigateToRetrainScreen={navigateToRetrainScreen}
        noFrame={true}
        openConfirmationModal={openConfirmationModal}
        showErrorStrip={showErrorStrip}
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
      {simulatorScreen === SimulatorScreenEnum.ZONOMONEY && (
        <ZonoMoneySimulator
          onClose={() => {
            setSimulatorScreen(SimulatorScreenEnum.WHATSAPP);
          }}
          open={simulatorScreen === SimulatorScreenEnum.ZONOMONEY}
          zonoMoneyUrl={zonoMoneyUrl}
        />
      )}
    </div>
  );
};

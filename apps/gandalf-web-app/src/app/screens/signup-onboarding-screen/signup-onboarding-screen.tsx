import React from 'react';
import './signup-onboarding-screen.scss';
import {
  AgentReadyModal,
  CustomInputTextArea,
  EmptyTestAgentView,
  MobileWhatsappSimulator,
  PNGS,
  SVGS,
  WelcomeModal,
} from '@zonofi/gandalf-components';
import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import { useSignupOnboardingScreen } from '@zonofi/gandalf-utilities';
import { ViewSampleFileScreen } from '../view-sample-file-screen/view-sample-file-screen';
import ChatSimulatorApp from '../../../remote-apps/chat-simulator-app/index';

export const SignupOnboardingScreen: React.FC = () => {
  const {
    fileContent,
    logoutUser,
    msgText,
    navigateToRetrainScreen,
    setMsgText,
    setViewFile,
    shouldTrainAgent,
    showAgentReadyModal,
    showWelcomeModal,
    testAIAgent,
    viewFile,
    viewSampleFile,
  } = useSignupOnboardingScreen();

  return (
    <>
      <div className="signup-onboarding-screen">
        <MobileWhatsappSimulator />
        {shouldTrainAgent && <WelcomeModal open={showWelcomeModal} />}
        {shouldTrainAgent && (
          <AgentReadyModal onClose={testAIAgent} open={showAgentReadyModal} />
        )}
      </div>
      {viewFile && (
        <ViewSampleFileScreen
          fileContent={fileContent}
          onBackClick={() => {
            setViewFile(false);
          }}
        />
      )}
    </>
  );
};

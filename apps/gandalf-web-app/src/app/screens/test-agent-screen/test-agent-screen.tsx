import {
  AgentReady,
  AgentTraining,
  ChatWithAgent,
  DeployAgent,
  PNGS,
  SVGS,
  UploadKnowledge,
} from '@zonofi/gandalf-components';
import { useTestAgentScreen } from '@zonofi/gandalf-utilities';
import React from 'react';
import './test-agent-screen.scss';

export const TestAgentScreen: React.FC = () => {
  const {
    navigateToAgentReady,
    navigateToHome,
    navigateToTestAgent,
    showPerfomanceDialogue,
    stepFromPath,
  } = useTestAgentScreen();

  const renderScreen = () => {
    switch (stepFromPath) {
      case 'upgradeKnowledge':
        return (
          <UploadKnowledge
            upgradeKnowledge={true}
            onBackClick={navigateToHome}
          />
        );
      case 'agentTraining':
        return <AgentTraining s3Keys={[]} />;
      case 'agentReady':
        return <AgentReady onTestYourAgentClick={navigateToTestAgent} />;
      case 'deployAgent':
        return <DeployAgent deployAgentClick={navigateToHome} />;
      default:
        return (
          <ChatWithAgent
            onBackClick={navigateToHome}
            onContinueClick={navigateToAgentReady}
            showPerfomanceDialogue={showPerfomanceDialogue}
          />
        );
    }
  };
  return (
    <div className="test-agent-screen primary-font-regular">
      <div className="test-agent-screen-header">
        <img
          src={PNGS.TestAndDeploy}
          alt=""
          className="test-agent-screen-header-image"
        />
        <div className="test-agent-screen-header-content">
          <span className="test-agent-screen-header-content-text primary-font-semibold">
            STEP 2
          </span>
          <span className="test-agent-screen-header-content-heading primary-font-bold">
            Test and Deploy Agent
          </span>
        </div>
        <div
          className="test-agent-screen-header-home"
          onClick={() => {
            navigateToHome();
          }}
        >
          <img
            src={SVGS.HomeIcon}
            alt=""
            className="test-agent-screen-header-home-icon"
          />
        </div>
      </div>
      <div className="test-agent-screen-body">{renderScreen()}</div>
    </div>
  );
};

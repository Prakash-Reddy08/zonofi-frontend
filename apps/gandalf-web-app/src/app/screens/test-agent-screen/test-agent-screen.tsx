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
import { LinearProgress } from '@mui/material';

export const TestAgentScreen: React.FC = () => {
  const {
    calculateCompletionPercentage,
    deployAgentClick,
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
        return <DeployAgent deployAgentClick={deployAgentClick} />;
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
        <div className="test-agent-screen-header-context">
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
        <div className="test-agent-screen-progress">
          <LinearProgress
            variant="determinate"
            value={calculateCompletionPercentage()}
            sx={{
              width: '100%',
              height: '6px',
              zIndex: 5,
              backgroundColor: '#D9D9D9',
              '& .MuiLinearProgress-bar': {
                backgroundColor: '#2ABB7F',
              },
            }}
          />
        </div>
      </div>
      <div className="test-agent-screen-body">{renderScreen()}</div>
    </div>
  );
};

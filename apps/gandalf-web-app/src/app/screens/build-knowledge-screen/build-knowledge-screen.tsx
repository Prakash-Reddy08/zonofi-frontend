import {
  AgentReady,
  AgentTraining,
  PNGS,
  SVGS,
  UploadKnowledge,
} from '@zonofi/gandalf-components';
import React from 'react';
import './build-knowledge-screen.scss';
import { useBuildKnowledgeScreen } from '@zonofi/gandalf-utilities';
import { LinearProgress } from '@mui/material';

export const BuildKnowledgeScreen: React.FC = () => {
  const {
    calculateCompletionPercentage,
    navigateToHome,
    navigateToTestAgent,
    s3Keys,
    stepFromPath,
    updateS3Keys,
  } = useBuildKnowledgeScreen();

  const renderScreen = () => {
    switch (stepFromPath) {
      case 'uploadKnowledge':
        return (
          <UploadKnowledge
            onBackClick={navigateToHome}
            updateS3Keys={updateS3Keys}
          />
        );
      case 'agentTraining':
        return <AgentTraining s3Keys={s3Keys} />;
      case 'agentReady':
        return <AgentReady onTestYourAgentClick={navigateToTestAgent} />;
      default:
        return null;
    }
  };
  return (
    <div className="build-knowledge-screen primary-font-regular">
      <div className="build-knowledge-screen-header">
        <div className="build-knowledge-screen-header-context">
          <img
            src={PNGS.BuildKnowledge}
            alt=""
            className="build-knowledge-screen-header-image"
          />
          <div className="build-knowledge-screen-header-content">
            <span className="build-knowledge-screen-header-content-text primary-font-semibold">
              STEP 1
            </span>
            <span className="build-knowledge-screen-header-content-heading primary-font-bold">
              Build Knowledge
            </span>
          </div>
          <div
            className="build-knowledge-screen-header-home"
            onClick={() => {
              navigateToHome();
            }}
          >
            <img
              src={SVGS.HomeIcon}
              alt=""
              className="build-knowledge-screen-header-home-icon"
            />
          </div>
        </div>
        <div className="build-knowledge-screen-progress">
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
      <div className="build-knowledge-screen-body">{renderScreen()}</div>
    </div>
  );
};

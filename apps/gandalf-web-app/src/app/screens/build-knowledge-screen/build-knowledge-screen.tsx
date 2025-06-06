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

export const BuildKnowledgeScreen: React.FC = () => {
  const {
    files,
    handleFileChange,
    handleSelect,
    inputRef,
    navigateToHome,
    onContinueClick,
    onTestYourAgentClick,
    process,
  } = useBuildKnowledgeScreen();

  const renderScreen = () => {
    switch (process) {
      case 'upload':
        return (
          <UploadKnowledge
            files={files}
            handleFileChange={handleFileChange}
            handleSelect={handleSelect}
            inputRef={inputRef}
            onBackClick={navigateToHome}
            onContinueClick={onContinueClick}
          />
        );
      case 'training':
        return <AgentTraining />;
      case 'success':
        return <AgentReady onTestYourAgentClick={onTestYourAgentClick} />;
      default:
        return null;
    }
  };
  return (
    <div className="build-knowledge-screen primary-font-regular">
      <div className="build-knowledge-screen-header">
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
      <div className="build-knowledge-screen-body">{renderScreen()}</div>
    </div>
  );
};

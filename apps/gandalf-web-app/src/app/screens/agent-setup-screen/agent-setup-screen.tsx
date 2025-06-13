import React from 'react';
import './agent-setup-screen.scss';
import { useAgentSetupScreen } from '@zonofi/gandalf-utilities';
import { StepCard, PNGS, SVGS } from '@zonofi/gandalf-components';

export const AgentSetupScreen: React.FC = () => {
  const { selectedStep, setSelectedStep, stepsObjects } = useAgentSetupScreen();
  return (
    <div className="agent-setup-screen primary-font-regular">
      <div className="agent-setup-screen-header">
        <img
          src={PNGS.Factory}
          alt=""
          className="agent-setup-screen-header-image"
        />
        <div className="agent-setup-screen-header-right">
          <span className="agent-setup-screen-header-right-text">
            Hello{' '}
            <span role="img" aria-label="waving-hand">
              👋
            </span>
          </span>
          <span className="agent-setup-screen-header-right-heading primary-font-bold">
            Agri Tech Pvt Ltd.
          </span>
        </div>
      </div>
      <div className="agent-setup-screen-container">
        <div className="agent-setup-screen-container-strip" />
        <div className="agent-setup-screen-container-body">
          <div className="agent-setup-screen-container-body-context">
            <span className="agent-setup-screen-container-body-context-text">
              Explore ZöTok
            </span>
            <span className="agent-setup-screen-container-body-context-heading primary-font-bold">
              Activate the ZöTok Agent on Your WhatsApp Business App
            </span>
            <span className="agent-setup-screen-container-body-context-description primary-font-semibold">
              Follow the steps in sequence, clicking Create to complete each
              action, and track your progress with the indicator.
            </span>
          </div>
          <div className="agent-setup-screen-container-body-steps">
            {stepsObjects.map((item) => {
              return <StepCard step={item} />;
            })}
          </div>
        </div>
      </div>
      <div className="agent-setup-screen-footer">
        <span className="agent-setup-screen-footer-text primary-font-regular">
          Powered by
        </span>
        <img
          src={SVGS.ZotokLogo}
          alt=""
          className="agent-setup-screen-footer-logo"
        />
      </div>
    </div>
  );
};

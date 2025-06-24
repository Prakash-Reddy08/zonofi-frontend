import React from 'react';
import './agent-setup-screen.scss';
import { useAgentSetupScreen } from '@zonofi/gandalf-utilities';
import { StepCard, PNGS, SVGS } from '@zonofi/gandalf-components';
import { LinearProgress } from '@mui/material';

export const AgentSetupScreen: React.FC = () => {
  const { calculateCompletionPercentage, firmName, logoutUser, stepsObjects } =
    useAgentSetupScreen();
  return (
    <div className="agent-setup-screen primary-font-regular">
      <div className="agent-setup-screen-header">
        <div className="agent-setup-screen-header-left">
          <img
            src={PNGS.Factory}
            alt=""
            className="agent-setup-screen-header-left-image"
          />
          <div className="agent-setup-screen-header-left-content">
            <span className="agent-setup-screen-header-left-content-text">
              Hello{' '}
              <span role="img" aria-label="waving-hand">
                👋
              </span>
            </span>
            <span className="agent-setup-screen-header-left-content-heading primary-font-bold">
              {firmName}
            </span>
          </div>
        </div>
        <img
          src={SVGS.LogoutIcon}
          alt=""
          className="agent-setup-screen-header-right-icon"
          onClick={() => logoutUser()}
        />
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
          <div className="agent-setup-screen-container-body-progress">
            <LinearProgress
              variant="determinate"
              value={calculateCompletionPercentage()}
              sx={{
                width: '100%',
                height: '10px',
                zIndex: 5,
                borderRadius: '50px',
                backgroundColor: '#CCEFE0',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#2ABB7F',
                  borderRadius: '50px',
                },
              }}
            />
            <div className="agent-setup-screen-container-body-progress-body">
              <img src={SVGS.TickGreenIcon} alt="" className="tick-icon" />
              <span className="progress-text primary-font-regular">{`${calculateCompletionPercentage()}% complete`}</span>
            </div>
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

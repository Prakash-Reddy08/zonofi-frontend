import React from 'react';
import { GIFS, SVGS } from '../../../assets';
import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import './deploy-agent.scss';

interface DeployAgentProps {
  deployAgentClick: () => void;
}
export const DeployAgent: React.FC<DeployAgentProps> = ({
  deployAgentClick,
}) => {
  return (
    <div className="deploy-agent">
      <div className="deploy-agent-body">
        <img
          src={GIFS.DeployAgent}
          alt=""
          className="deploy-agent-body-image"
        />
        <div className="deploy-agent-body-text">
          <span className="deploy-agent-body-text-heading primary-font-bold">
            Agent is ready to deploy
          </span>
          <span className="deploy-agent-body-text-description primary-font-regular"></span>
        </div>
      </div>
      <div className="deploy-agent-footer">
        <ZoButton
          onClick={deployAgentClick}
          label={'Deploy Your Agent'}
          endIcon={<img src={SVGS.HomeWhiteIcon} alt="" />}
          className="deploy-agent-footer-button"
        />
      </div>
    </div>
  );
};

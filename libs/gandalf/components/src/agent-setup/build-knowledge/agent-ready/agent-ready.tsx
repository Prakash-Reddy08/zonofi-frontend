import React from 'react';
import { GIFS, SVGS } from '../../../assets';
import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import './agent-ready.scss';

interface AgentReadyProps {
  onTestYourAgentClick: () => void;
}

export const AgentReady: React.FC<AgentReadyProps> = ({
  onTestYourAgentClick,
}) => {
  return (
    <div className="agent-ready">
      <div className="agent-ready-body">
        <img
          src={GIFS.ExcitedRobot}
          alt=""
          className="agent-ready-body-image"
        />
        <div className="agent-ready-body-text">
          <span className="agent-ready-body-text-heading primary-font-bold">
            Agent is ready to test
          </span>
          <span className="agent-ready-body-text-description primary-font-regular"></span>
        </div>
      </div>
      <div className="agent-ready-footer">
        <ZoButton
          onClick={onTestYourAgentClick}
          label={'Test Your Agent'}
          endIcon={<img src={SVGS.RightArrowIcon} alt="" />}
          className="agent-ready-footer-button"
        />
      </div>
    </div>
  );
};

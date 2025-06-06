import React from 'react';
import { PNGS } from '../../../assets';
import './agent-training.scss';

export const AgentTraining: React.FC = () => {
  return (
    <div className="agent-training">
      <img src={PNGS.AgentTraining} alt="" className="agent-training-image" />
      <span className="agent-training-heading primary-font-bold">
        Agent is getting trained
      </span>
    </div>
  );
};

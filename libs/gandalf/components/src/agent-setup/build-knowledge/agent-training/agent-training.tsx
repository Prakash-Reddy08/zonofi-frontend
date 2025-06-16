import React from 'react';
import { GIFS } from '../../../assets';
import './agent-training.scss';
import { useAgentTraining } from './hooks/use-agent-training';

interface AgentTrainingProps {
  s3Keys: string[];
}

export const AgentTraining: React.FC<AgentTrainingProps> = ({ s3Keys }) => {
  useAgentTraining({ s3Keys: s3Keys });
  return (
    <div className="agent-training">
      <img
        src={GIFS.EducationalRobot}
        alt=""
        className="agent-training-image"
      />
      <span className="agent-training-heading primary-font-bold">
        Agent is getting trained
      </span>
    </div>
  );
};

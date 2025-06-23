import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import React from 'react';
import './agent-performance.scss';

interface AgentPerformanceProps {
  onGoodClick: () => void;
  onPoorClick: () => void;
}

export const AgentPerformance: React.FC<AgentPerformanceProps> = ({
  onGoodClick,
  onPoorClick,
}) => {
  return (
    <div className="agent-performance primary-font-regular">
      <div className="agent-performance-text">
        <span className="agent-performance-text-heading primary-font-semibold">
          Rate ZOAI Agent response
        </span>
        <span className="agent-performance-text-description primary-font-regular">
          Your rating will be saved in the report download. You can also add a
          note for yourself or your team.
        </span>
      </div>
      <div className="agent-performance-buttons">
        <ZoButton
          onClick={onGoodClick}
          label={'Good'}
          startIcon={<div className="agent-performance-buttons-good"></div>}
          className="agent-performance-buttons-btn"
        />
        <ZoButton
          onClick={onPoorClick}
          label={'Poor'}
          startIcon={<div className="agent-performance-buttons-poor"></div>}
          className="agent-performance-buttons-btn"
        />
      </div>
    </div>
  );
};

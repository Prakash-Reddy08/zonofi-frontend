import { ALL_ROUTES, SpotlightCard } from '@zonofi/shared';
import React from 'react';
import './jtbd-preview-flow-card.scss';
import { ZoButton } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';

export const JTBDPreviewFlowCard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="jtbd-preview-flow-card">
      <SpotlightCard
        className="primary-font-semibold card-spotlight-completed"
        spotlightColor={`rgba(214, 228, 230, 0.6)`}
      >
        <div className="jtbd-preview-flow-card-wrapper">
          <span className="card-text">
            See how customers can order your products.
          </span>
          <ZoButton
            onClick={() => {
              navigate(ALL_ROUTES.PREVIEW_FLOW.path);
            }}
            label={'Preview Flow'}
            className="card-button"
          />
        </div>
      </SpotlightCard>
    </div>
  );
};

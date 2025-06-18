import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { useLocation } from 'react-router-dom';
import '../beat-plan-container/beat-plan-container.scss';

export const BeatPlanCreateHeader: React.FC = () => {
  const location = useLocation();
  const lastSegment = location.pathname.split('/').filter(Boolean).pop();

  return (
    <div className="beat-plan-headers-container">
      <div className="beat-plan-headers-container-left">
        <img
          src={SHARED_SVGS.CloseIconSmall}
          alt="closeIcon"
          className="beat-plan-headers-container-left-image"
        />
        <span className="beat-plan-headers-container-left-text primary-font-regular">
          Create Beat Plan By {lastSegment === 'route' ? 'Route' : 'Customers'}
        </span>
      </div>
      <div className="beat-plan-headers-container-right">
        <ZoButton
          onClick={() => {}}
          label={'Cancel'}
          className="beat-plan-headers-container-right-cancel  primary-font-regular"
        />
        <ZoButton
          onClick={() => {}}
          label={'Create'}
          className="beat-plan-headers-container-right-save primary-font-regular"
        />
      </div>
    </div>
  );
};

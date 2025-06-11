import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';

export const BeatPlanRouteHeaders: React.FC = () => {
  return (
    <div className="beat-plan-route-headers-container">
      <div className="beat-plan-route-headers-container-left">
        <img
          src={SHARED_SVGS.CloseIconSmall}
          alt="closeIcon"
          className="beat-plan-route-headers-container-left-image"
        />
        <span className="beat-plan-route-headers-container-left-text primary-font-regular">
          Create Beat Plan By Route
        </span>
      </div>
      <div className="beat-plan-route-headers-container-right">
        <ZoButton
          onClick={() => {}}
          label={'Cancel'}
          className="beat-plan-route-headers-container-right-cancel  primary-font-regular"
        />
        <ZoButton
          onClick={() => {}}
          label={'Save'}
          className="beat-plan-route-headers-container-right-save primary-font-regular"
        />
      </div>
    </div>
  );
};

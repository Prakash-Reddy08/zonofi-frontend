import React from 'react';
import { PNGS } from '../../../assets';
import './waba-pre-requirements.scss';

export const WabaPreRequirements: React.FC = () => {
  return (
    <div className="waba-pre-requirements">
      <div className="waba-pre-requirements-container">
        <div className="waba-pre-requirements-container-header">
          <img
            src={PNGS.WabaSetupIcon}
            alt=""
            className="waba-pre-requirements-container-header-icon"
          />
          <div className="waba-pre-requirements-container-header-text">
            <span className="waba-pre-requirements-container-header-text-heading primary-font-bold">
              WABA Setup Pre-requirements
            </span>
            <span className="waba-pre-requirements-container-header-text-description primary-font-regular">
              To set up a WABA, Meta requires a Facebook Business Profile.
              During sign-up, you can create a new profile or use an existing
              one, then proceed to create your WhatsApp Business Account.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

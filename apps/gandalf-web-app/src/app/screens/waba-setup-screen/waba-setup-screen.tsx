import {
  PNGS,
  SVGS,
  WabaPreRequirements,
  WabaSignup,
} from '@zonofi/gandalf-components';
import { useWabaSetupScreen } from '@zonofi/gandalf-utilities';
import React from 'react';
import './waba-setup-screen.scss';

export const WabaSetupScreen: React.FC = () => {
  const { navigateToHome } = useWabaSetupScreen();
  return (
    <div className="waba-setup-screen">
      <div className="waba-setup-screen-header">
        <img
          src={PNGS.Whatsapp}
          alt=""
          className="waba-setup-screen-header-image"
        />
        <div className="waba-setup-screen-header-content">
          <span className="waba-setup-screen-header-content-text primary-font-semibold">
            STEP 3
          </span>
          <span className="waba-setup-screen-header-content-heading primary-font-bold">
            Deploy Agent On Your WhatsApp
          </span>
        </div>
        <div
          className="waba-setup-screen-header-home"
          onClick={() => {
            navigateToHome();
          }}
        >
          <img
            src={SVGS.HomeIcon}
            alt=""
            className="waba-setup-screen-header-home-icon"
          />
        </div>
      </div>
      <div className="waba-setup-screen-body">
        {/* <WabaPreRequirements /> */}
        <WabaSignup />
      </div>
    </div>
  );
};

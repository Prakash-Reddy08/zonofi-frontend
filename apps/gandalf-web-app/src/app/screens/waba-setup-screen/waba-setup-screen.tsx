import {
  PNGS,
  SVGS,
  WabaCreationSuccess,
  WabaLaunch,
  WabaPreRequirements,
  WabaSignup,
  WabaLoader,
} from '@zonofi/gandalf-components';
import { useWabaSetupScreen } from '@zonofi/gandalf-utilities';
import React from 'react';
import './waba-setup-screen.scss';

export const WabaSetupScreen: React.FC = () => {
  const {
    generateSignupLink,
    goToWabaRequirements,
    goToWabaSignup,
    isWabaSigningUp,
    launchWhatsAppSignup,
    mobileNumber,
    navigateToHome,
    stepFromPath,
    updateMobileNumber,
    wabaData,
  } = useWabaSetupScreen();

  const renderStep = () => {
    switch (stepFromPath) {
      case 'requirements':
        return (
          <WabaPreRequirements
            onBackClick={navigateToHome}
            onContinueClick={goToWabaSignup}
          />
        );
      case 'signUp':
        return (
          <WabaSignup
            isLoading={isWabaSigningUp}
            mobileNumber={mobileNumber}
            onBackClick={goToWabaRequirements}
            onContinueClick={generateSignupLink}
            updateMobileNumber={updateMobileNumber}
            wabaData={wabaData}
          />
        );
      case 'launch':
        return (
          <WabaLaunch
            displayName={wabaData?.displayName}
            mobileNumber={mobileNumber}
            onBackClick={goToWabaSignup}
            onContinueClick={launchWhatsAppSignup}
          />
        );
      case 'success':
        return (
          <WabaCreationSuccess userData={wabaData} goToHome={navigateToHome} />
        );
      case 'loader':
        return <WabaLoader />;
      default:
        return (
          <WabaPreRequirements
            onBackClick={navigateToHome}
            onContinueClick={goToWabaSignup}
          />
        );
    }
  };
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
      <div className="waba-setup-screen-body">{renderStep()}</div>
    </div>
  );
};

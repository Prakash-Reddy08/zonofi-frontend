import {
  PNGS,
  SVGS,
  WabaCreationSuccess,
  WabaLaunch,
  WabaPreRequirements,
  WabaSignup,
  WabaLoader,
  WabaGenerateLink,
  WabaCopyShortLink,
} from '@zonofi/gandalf-components';
import { useWabaSetupScreen } from '@zonofi/gandalf-utilities';
import React from 'react';
import './waba-setup-screen.scss';
import { LinearProgress } from '@mui/material';

export const WabaSetupScreen: React.FC = () => {
  const {
    calculateCompletionPercentage,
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
    goToWabaGenerateLink,
    goToWabaCopyShortLink,
  } = useWabaSetupScreen();

  const renderStep = () => {
    switch (stepFromPath) {
      case 'requirements':
        return (
          <WabaPreRequirements
            onBackClick={navigateToHome}
            onContinueClick={goToWabaGenerateLink}
          />
        );
      case 'generateLink':
        return (
          <WabaGenerateLink
            onBackClick={goToWabaRequirements}
            onContinueClick={goToWabaCopyShortLink}
          />
        );
      case 'copyShortLink':
        return <WabaCopyShortLink onBackClick={goToWabaGenerateLink} />;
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
      case 'facebook-redirect-handler':
        return <WabaLoader />;
      default:
        return null;
    }
  };
  return (
    <div className="waba-setup-screen">
      <div className="waba-setup-screen-header">
        <div className="waba-setup-screen-header-context">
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
        <div className="waba-setup-screen-header-progress">
          <LinearProgress
            variant="determinate"
            value={calculateCompletionPercentage()}
            sx={{
              width: '100%',
              height: '6px',
              zIndex: 5,
              backgroundColor: '#D9D9D9',
              '& .MuiLinearProgress-bar': {
                backgroundColor: '#2ABB7F',
              },
            }}
          />
        </div>
      </div>

      <div className="waba-setup-screen-body">{renderStep()}</div>
    </div>
  );
};

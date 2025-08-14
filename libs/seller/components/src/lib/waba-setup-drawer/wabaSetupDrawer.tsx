import React, { useEffect } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { DrawerWrapperNew, ZoButton, ZoSelect } from '@zonofi/zo-components';
import './wabaSetupDrawer.scss';
import {
  dispatch,
  getActiveChecklistItemIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getTourDataFromFirbase,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  JTBDEventType,
  updateActiveTourTooltipIndex,
  useAppSelector,
  useEventTracking,
  useLazyGenerateEmbeddedSignupLinkQuery,
  updateIsWabaSetupDrawerOpen,
} from '@zonofi/seller-rtk-store';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { finService } from '@zonofi/seller-rtk-store';
import EmbeddedLinkCard from './components/embedded-signup-link';
import { updateTourProgress } from '@zonofi/seller-tour-stack';

interface WabaSetupDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wabaSetupStarted: boolean;
  setWabaSetupStarted: (value: boolean) => void;
  wabaSetupDone: boolean;
  wabaSetupFailed: boolean;
  setWabaSetupDone: (value: boolean) => void;
  setWabaSetupFailed: (value: boolean) => void;
  setBookSlotDrawerOpen?: (value: boolean) => void;
}

export const WabaSetupDrawer: React.FC<WabaSetupDrawerProps> = ({
  isOpen,
  onClose,
  wabaSetupStarted,
  setWabaSetupStarted,
  wabaSetupDone,
  wabaSetupFailed,
  setWabaSetupDone,
  setWabaSetupFailed,
  setBookSlotDrawerOpen,
}) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const workspaceDetails = useAppSelector(getWorkspace);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const [generateEmbeddedSignupLink, generateEmbeddedSignupLinkResponse] =
    useLazyGenerateEmbeddedSignupLinkQuery();
  const { trackEvent } = useEventTracking();

  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const isTourActive = useAppSelector(getIsTourActive);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);

  const embeddedSignupLink = generateEmbeddedSignupLinkResponse?.data?.esLink;

  const isInitialState =
    !wabaSetupStarted && !wabaSetupDone && !wabaSetupFailed;
  useEffect(() => {
    if (isTourActive && generateEmbeddedSignupLinkResponse?.isSuccess) {
      dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
    }
  }, [generateEmbeddedSignupLinkResponse]);

  React.useEffect(() => {
    return () => {
      setWabaSetupStarted(false);
      setWabaSetupDone(false);
      setWabaSetupFailed(false);
    };
  }, []);

  const renderIcons = () => {
    return (
      <div className="waba-setup-icons">
        <img src={SHARED_PNGS.MetaIcon} alt="meta-icon" />
        <img src={SHARED_SVGS.RefreshIconNew} alt="refresh-icon" />
        <img src={SHARED_SVGS.ZotokAppsLogo} alt="zotok-apps-logo" />
      </div>
    );
  };

  const formatPhoneNumber = (number: string) => {
    // Convert to string to work with digits
    let numStr = number.toString();

    // Check if it's a 13-digit number
    if (numStr.length === 13) {
      // Remove first digit
      numStr = numStr.substring(1);

      // Add + at beginning
      numStr = '+' + numStr;

      // Add spacing after first two digits
      numStr = numStr.substring(0, 3) + ' ' + numStr.substring(3);
    }

    return numStr;
  };

  const renderFirmDetails = () => {
    return (
      <div style={{ marginBottom: '60px' }} className="waba-setup-firm-details">
        <div className="waba-setup-firm-details-column">
          <div className="waba-setup-firm-details-row">
            <div className="waba-setup-firm-details-label font-14-regular-primary">
              Firm Name:
            </div>
            <div className="font-14-bold-tertiary">
              {workspaceDetails?.businessDetails?.companyName || ''}{' '}
              <img
                src={SHARED_SVGS.AcceptTick}
                width={12}
                height={12}
                className="waba-setup-tick-icon"
                alt="edit-icon"
              />
            </div>
          </div>
          <div className="waba-setup-firm-details-row">
            <div className="waba-setup-firm-details-label font-14-regular-primary">
              Mobile Number:
            </div>
            <div className="font-14-bold-tertiary">
              {formatPhoneNumber(userData?.mobile || '')}{' '}
              <img
                src={SHARED_SVGS.AcceptTick}
                width={12}
                height={12}
                className="waba-setup-tick-icon"
                alt="edit-icon"
              />
            </div>
          </div>
          <div className="waba-setup-firm-details-row">
            <div className="waba-setup-firm-details-label font-14-regular-primary">
              Email ID:
            </div>
            <div className="font-14-bold-tertiary">
              {workspaceDetails?.businessDetails?.companyEmail || ''}{' '}
              <img
                src={SHARED_SVGS.AcceptTick}
                width={12}
                height={12}
                className="waba-setup-tick-icon"
                alt="edit-icon"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderLoader = () => {
    return (
      <div className="waba-setup-loader-container">
        <div className="waba-setup-loader-container-loader"></div>
      </div>
    );
  };

  const renderSuccessIcon = () => {
    return (
      <div className="waba-setup-success-icon">
        <img
          src={SHARED_SVGS.SuccessTick}
          width={80}
          height={80}
          alt="success-icon"
        />
      </div>
    );
  };

  const renderFailedIcon = () => {
    return (
      <div className="waba-setup-failed-icon">
        <img
          src={SHARED_PNGS.FailedImage}
          width={120}
          height={120}
          alt="failed-icon"
        />
      </div>
    );
  };

  const renderFailedButtons = () => {
    return (
      <div className="waba-setup-failed-buttons">
        <ZoButton
          variant="secondary"
          label="Close"
          className="waba-setup-button"
          onClick={() => {
            onClose();
          }}
        />
        <ZoButton
          variant="primary"
          label="Try Again"
          className="waba-setup-button"
          onClick={() => {
            setWabaSetupStarted(false);
            setWabaSetupDone(false);
            setWabaSetupFailed(false);
          }}
        />
      </div>
    );
  };

  const WABA_SETUP_MESSAGES = {
    DEFAULT:
      'To setup a WABA account META requires businesses to create a Facebook Business Profile and then create a WhatsApp Business Account for it. The sign-up process will run you through steps and help you create new business profile or use the existing profile and then create a WABA. ',
    IN_PROGRESS:
      'The setup is continuing in a new tab. Please follow the steps there to complete your WABA embedded sign up.',
    FAILED: 'Click on try again to start the setup again.',
    SUCCESS: 'WABA account created successfully!',
  };

  const renderInitialState = () => {
    return (
      <>
        {renderIcons()}
        <div className="waba-setup-status-text font-16-bold-tertiary">
          Sign-up for Whatsapp Business Account (WABA)
        </div>
        <div
          className="waba-setup-message font-14-regular-primary"
          style={{ marginBottom: '60px' }}
        >
          {WABA_SETUP_MESSAGES.DEFAULT}
        </div>
        <div
          style={{ marginBottom: '12px' }}
          className="waba-setup-message font-14-regular-primary"
        >
          WhatsApp business account will be created with these details
        </div>
        {renderFirmDetails()}
        {embeddedSignupLink && (
          <EmbeddedLinkCard
            onClick={() => {
              if (isTourActive && activeTourTooltipIndex === 2) {
                dispatch(
                  updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
                );
              }
              // setWabaSetupStarted(true);
            }}
            link={embeddedSignupLink}
            onRegenerateLinkClick={() => {
              trackEvent(JTBDEventType.SIGNUP_WABA_EMBEDDED_SIGNUP_STARTED);
              generateEmbeddedSignupLink({
                sellerWorkspaceId: sellerWorkspaceId,
              });
            }}
            isLoading={generateEmbeddedSignupLinkResponse.isLoading}
          />
        )}
        {!embeddedSignupLink && (
          <div
            style={{ marginBottom: '12px' }}
            className="waba-setup-message font-14-regular-primary"
          >
            Click on the "Generate link" to generate a sign-up link{' '}
          </div>
        )}
        {!embeddedSignupLink && (
          <>
            <ZoButton
              variant="primary"
              label="I will do it myself"
              className="waba-setup-primary-button tour-waba-embedded-signup-card"
              style={{ marginTop: '0px', width: '340px' }}
              isLoading={generateEmbeddedSignupLinkResponse.isLoading}
              onClick={() => {
                trackEvent(JTBDEventType.SIGNUP_WABA_EMBEDDED_SIGNUP_STARTED);
                dispatch(updateIsWabaSetupDrawerOpen(true));
                onClose();
                // generateEmbeddedSignupLink({
                //   sellerWorkspaceId: sellerWorkspaceId,
                // });
                finService.trackEvent('waba-generate-link', {
                  user_id: userData?.id,
                  email: userData?.email,
                  name: userData?.firstName + ' ' + userData?.lastName,
                  sellerWorkspaceId: workspaceId,
                });
                if (isTourActive) {
                  const checklistItemId = tourDataFromFirebase?.find(
                    (tour) => tour.order === activeChecklistItemIndex
                  )?.id;
                  checklistItemId && updateTourProgress(checklistItemId);
                }
              }}
              type="button"
            />
            <ZoButton
              variant="secondary"
              label="Need Help in Sign up Book Slot"
              style={{ marginTop: '5px', width: '340px' }}
              isLoading={generateEmbeddedSignupLinkResponse.isLoading}
              onClick={() => {
                setBookSlotDrawerOpen?.(true);
              }}
              type="button"
            />
          </>
        )}
      </>
    );
  };

  const renderSetupStarted = () => {
    return (
      <>
        {renderIcons()}
        {renderLoader()}
        <div className="waba-setup-status-text font-16-bold-tertiary">
          WABA Creation in progress...
        </div>
        <div
          style={{ width: '400px' }}
          className="waba-setup-message font-14-regular-primary"
        >
          {WABA_SETUP_MESSAGES.IN_PROGRESS}
        </div>
        {/* <ZoButton
          variant="primary"
          label="Generate Link"
          className="waba-setup-primary-button"
          onClick={() => {
            generateEmbeddedSignupLink({
              sellerWorkspaceId: sellerWorkspaceId,
            });
            isChecklistSidebarRendering &&
              dispatch(updateChecklistItemCompleted('Generate WABA Link'));
            dispatch(updateActiveChecklistTaskItem('WABA Sign Up'));
          }}
          type="button"
        /> */}
      </>
    );
  };

  const renderSetupDone = () => {
    trackEvent(JTBDEventType.SIGNUP_WABA_SETUP_COMPLETE);
    return (
      <>
        {renderIcons()}
        {renderSuccessIcon()}
        <div className="waba-setup-status-text font-16-bold-tertiary">
          WABA account created successfully!
        </div>
        <ZoButton
          variant="primary"
          label="Done"
          className="waba-setup-primary-button"
          onClick={onClose}
          type="button"
        />
      </>
    );
  };

  const renderSetupFailed = () => {
    return (
      <>
        {renderIcons()}
        {renderFailedIcon()}
        <div className="waba-setup-status-text font-16-bold-tertiary">
          WABA Account Creation Failed!
        </div>
        <div className="waba-setup-message font-14-regular-primary">
          {WABA_SETUP_MESSAGES.FAILED}
        </div>
        {renderFailedButtons()}
      </>
    );
  };

  return (
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'40%'}>
      <div className="add-waba-account-drawer tour-waba-drawer">
        <div className="add-waba-account-drawer-header">
          <span className="add-waba-account-drawer-header-name font-16-bold-tertiary">
            Setup WABA Account
          </span>
          <img
            src={Z_SVGS.DrawerClose}
            alt="close-drawer"
            width={16}
            height={16}
            onClick={onClose}
          />
        </div>
        <div className="waba-setup-content">
          <div className="waba-setup-content-wrapper tour-waba-setup-content-wrapper">
            {wabaSetupStarted &&
              !wabaSetupDone &&
              !wabaSetupFailed &&
              renderSetupStarted()}
            {wabaSetupDone && renderSetupDone()}
            {wabaSetupFailed && renderSetupFailed()}
            {!wabaSetupStarted &&
              !wabaSetupDone &&
              !wabaSetupFailed &&
              renderInitialState()}
          </div>
        </div>
      </div>
    </DrawerWrapperNew>
  );
};

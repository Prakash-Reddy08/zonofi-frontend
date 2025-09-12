import React, { useEffect } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { DrawerWrapperNew, ZoButton, ZoInputText } from '@zonofi/zo-components';
import './wabaSetupDrawerNew.scss';
import {
  dispatch,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getWorkspaceId,
  updateActiveTourTooltipIndex,
  updateIsEmbeddedSignupScreenOpen,
  useAppSelector,
  useLazyGenerateEmbeddedSignupLinkQuery,
  updateIsWabaSetupDrawerOpen,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { Modal, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { useSearchParams } from 'react-router-dom';
import { useWabaSetupDrawerNew } from './components/useWabaSetupDrawerNew';

interface WabaSetupDrawerProps {
  isOpen: boolean;
  onClose: () => void;

  setBookSlotDrawerOpen?: (value: boolean) => void;
}

interface WabaRequirementsCard {
  icon: string;
  heading: string;
  description: string;
}

export const WabaSetupDrawerNew: React.FC<WabaSetupDrawerProps> = ({
  isOpen,
  onClose,

  setBookSlotDrawerOpen,
}) => {
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const [generateEmbeddedSignupLink, generateEmbeddedSignupLinkResponse] =
    useLazyGenerateEmbeddedSignupLinkQuery();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const isTourActive = useAppSelector(getIsTourActive);
  const companyUserEmail =
    useAppSelector(getWorkspace)?.businessDetails?.companyEmail;

  const { email, setEmail, modal, setModal, handleEmailUpdate } =
    useWabaSetupDrawerNew();

  useEffect(() => {
    if (isTourActive && generateEmbeddedSignupLinkResponse?.isSuccess) {
      dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
    }
  }, [generateEmbeddedSignupLinkResponse]);

  React.useEffect(() => {
    return () => {};
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();

  React.useEffect(() => {
    if (generateEmbeddedSignupLinkResponse?.isSuccess) {
      const redirectLink = generateEmbeddedSignupLinkResponse?.data?.esLink;

      console.log('redirectLink', redirectLink);
      if (redirectLink) {
        try {
          // Parse the URL to extract or add esLinkId
          const url = new URL(redirectLink);
          console.log('url ===========================> jtnd', url);
          const esLinkId = generateEmbeddedSignupLinkResponse?.data?.esLinkID;
          console.log('esLinkId ===========================> jtnd', esLinkId);

          const updateQuery = () => {
            // clone existing params to keep them
            const params = new URLSearchParams(searchParams);
            params.set('esLinkId', esLinkId); // set/update param
            setSearchParams(params); // updates URL without page reload

            // Also store esLinkId in localStorage
            localStorage.setItem('esLinkId', esLinkId);
          };
          // Ensure esLinkId is in the URL params
          updateQuery();
          // Dispatch action to update embedded signup screen state
          dispatch(updateIsEmbeddedSignupScreenOpen(true));
          dispatch(updateIsWabaSetupDrawerOpen(false));

          // Navigate to the link in the current window with added params
          // window.location.href = url.toString();
        } catch (error) {
          console.error('Error processing redirect URL:', error);
          // Navigate to the original link if there's an error
          // window.location.href = redirectLink;
        }
      }
    }
  }, [generateEmbeddedSignupLinkResponse]);

  const requirements = [
    {
      icon: SHARED_PNGS.MetaIcon,
      heading: 'Facebook Business Manager Account',
      description:
        'Must be verified (Business Verification complete). Admin access required to configure WhatsApp settings.',
    },
    {
      icon: SHARED_SVGS.WhatsAppIcon,
      heading: 'WhatsApp Business Phone Number',
      description:
        'A dedicated phone number not already registered on WhatsApp (Consumer or Business). Can receive international SMS or voice calls (used during verification).',
    },
    {
      icon: SHARED_SVGS.WebsiteEmail,
      heading: 'Business Website & Email',
      description:
        'Publicly accessible website representing the business. Business info (email, address, phone) should match Facebook Business details.',
    },
    {
      icon: SHARED_PNGS.FacebookSystemAccessToken,
      heading: 'Facebook System User & Access Token',
      description:
        'If you are hosting WABA yourself, create a Facebook App and System User. You’ll also need a Long-Lived Access Token for secure API access.',
    },
    {
      icon: SHARED_PNGS.AgentKnowledge2,
      heading: 'Legal Business Documents (if needed)',
      description:
        'Meta may ask for legal documents like GST, PAN, or Incorporation proof. All details must match your Facebook Business profile.',
    },
  ];

  const WabaRequirementsCard: React.FC<WabaRequirementsCard> = ({
    icon,
    heading,
    description,
  }) => {
    return (
      <div className="waba-requirements-card">
        <div className="waba-requirements-card-left">
          <img src={icon} alt="" className="waba-requirements-card-left-icon" />
        </div>
        <div className="waba-requirements-card-right">
          <span className="waba-requirements-card-right-heading primary-font-semibold">
            {heading}
          </span>
          <span className="waba-requirements-card-right-description primary-font-regular">
            {description}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div>
      <DrawerWrapperNew open={isOpen} onClose={onClose} width={'40%'}>
        <div className="add-waba-account-drawer tour-waba-drawer">
          <div
            className="add-waba-account-drawer-header"
            style={{ position: 'sticky', top: 0 }}
          >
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
            <div className="waba-pre-requirements-container">
              <div
                className="waba-pre-requirements-container-header"
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <span style={{ display: 'flex' }}>
                  <img
                    src={SHARED_PNGS.WabaSetupIcon}
                    alt=""
                    className="waba-pre-requirements-container-header-icon"
                  />
                </span>
                <div
                  className="waba-pre-requirements-container-header-text"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    marginTop: 16,
                    marginBottom: 32,
                  }}
                >
                  <span
                    style={{ fontSize: 20, paddingBottom: 2 }}
                    className="waba-pre-requirements-container-header-text-heading primary-font-bold"
                  >
                    WABA Setup Pre-requirements
                  </span>
                  <span className="waba-pre-requirements-container-header-text-description primary-font-regular">
                    To set up a WABA, Meta requires a Facebook Business Profile.
                    During sign-up, you can create a new profile or use an
                    existing one, then proceed to create your WhatsApp Business
                    Account.
                  </span>
                </div>
              </div>
              <div className="waba-pre-requirements-container-body">
                {requirements.map((item) => {
                  return (
                    <WabaRequirementsCard
                      icon={item.icon}
                      heading={item.heading}
                      description={item.description}
                    />
                  );
                })}
              </div>
            </div>
            {/* <div className="waba-setup-content-wrapper tour-waba-setup-content-wrapper">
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
          </div> */}
          </div>
          <div
            className="waba-setup-content-footer"
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              backgroundColor: '#132C45',
              height: 80,
              padding: '12px 24px',
              boxSizing: 'border-box',
              position: 'sticky',
              bottom: 0,
            }}
          >
            <ZoButton
              variant="secondary"
              isLoading={false}
              onClick={() => {
                setBookSlotDrawerOpen(true);
                onClose();
              }}
              label={'Need Help in Sign up Book Slot'}
              style={{ border: '1px solid #32A7E8', width: '50%' }}
              className=""
            />
            <ZoButton
              variant="secondary"
              // isLoading={generateEmbeddedSignupLinkResponse?.isLoading}
              onClick={() => {
                if (companyUserEmail) {
                  generateEmbeddedSignupLink({
                    sellerWorkspaceId: sellerWorkspaceId,
                  });
                } else {
                  setModal(true);
                }
              }}
              label={'I’ll Sign up on My Own'}
              style={{
                width: '50%',
                borderRadius: 4,
                color: '#ffffff',
                background:
                  'linear-gradient(93deg, #32A7E8 6.97%, #8C3CFF 113.11%)',
              }}
              className=""
            />
          </div>
        </div>
        {modal && (
          <div className="wabaSetupEmail__overlay">
            <div className="wabaSetupEmail__modal">
              <img
                src={SHARED_SVGS?.alertIcon}
                alt="alertSvg"
                width={127}
                height={127}
              />
              <div className="wabaSetupEmail__modal__container">
                <span className="wabaSetupEmail__modal__container__title primary-font-semibold">
                  Missing Information for WABA Account setup
                </span>
                <span className="wabaSetupEmail__modal__container__description">
                  Please fill the required field to continue
                </span>
              </div>
              <div className="wabaSetupEmail__modal__input">
                <ZoInputText
                  name="Email"
                  value={email}
                  title="Email"
                  inputFieldProps={{
                    name: 'Email ID',
                    value: email,
                    onChange: (e) => setEmail(e?.target?.value),
                    style: {
                      width: '100%',
                    },
                  }}
                  placeholder="Enter Email ID"
                  required={true}
                  customZoInputContainerTitle={{
                    paddingBottom: 2,
                    marginBottom: 2,
                    fontWeight: 500,
                    lineHeight: '20px',
                    fontFamily: 'Segoe-UI-VF',
                  }}
                  onBlur={() => {}}
                />
              </div>

              <div className="wabaSetupEmail__modal__input__buttonContainer">
                <ZoButton
                  onClick={() => {
                    setModal(false);
                  }}
                  label={'Cancel'}
                  style={{
                    color: '#32A7E8',
                    fontSize: '14px',
                    backgroundColor: 'transparent',
                    border: '1px solid #32A7E8',
                    borderRadius: '4px',
                    width: '154px',
                  }}
                />
                <ZoButton
                  onClick={() => {
                    if (email) {
                      handleEmailUpdate();
                    }
                  }}
                  label={'Continue'}
                  style={{
                    width: '154px',
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </DrawerWrapperNew>
    </div>
  );
};

import React, { useEffect } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { DrawerWrapperNew, ZoButton } from '@zonofi/zo-components';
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
} from '@zonofi/seller-rtk-store';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { useSearchParams } from 'react-router-dom';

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
            isLoading={generateEmbeddedSignupLinkResponse?.isLoading}
            onClick={() => {
              generateEmbeddedSignupLink({
                sellerWorkspaceId: sellerWorkspaceId,
              });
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
    </DrawerWrapperNew>
  );
};

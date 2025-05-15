import React from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { DrawerWrapperNew, ZoButton, ZoSelect } from '@zonofi/zo-components';
import './wabaSetupDrawer.scss';
import {
  dispatch,
  getShowChecklistSidebar,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  updateActiveChecklistTaskItem,
  updateChecklistItemCompleted,
  useAppSelector,
  useLazyGenerateEmbeddedSignupLinkQuery,
} from '@zonofi/seller-rtk-store';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import EmbeddedLinkCard from '../components/embedded-signup-link';

interface WabaSetupDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WabaSetupDrawer: React.FC<WabaSetupDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const workspaceDetails = useAppSelector(getWorkspace);
  const userData = useAppSelector(getUserData);
  const [generateEmbeddedSignupLink, generateEmbeddedSignupLinkResponse] =
    useLazyGenerateEmbeddedSignupLinkQuery();

  const isChecklistSidebarRendering = useAppSelector(getShowChecklistSidebar);

  const renderEntityIsAvailable = (
    entityValue: string,
    entityLabel: string
  ) => {
    return (
      <>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 4,
          }}
        >
          <img
            src={SHARED_SVGS.CheckBoxGreenSVG}
            alt="check-box-green"
            width={16}
            height={16}
          />
        </div>
        <div
          className="font-primary-regular"
          style={{
            fontSize: '12px',
            fontWeight: '400',
            marginRight: '4px',
            color: '#000000',
            fontFamily: 'Segoe-UI-VF',
          }}
        >
          {entityLabel}
        </div>
        <div
          className="font-primary-regular"
          style={{
            fontSize: '12px',
            fontWeight: '600',
            marginRight: '4px',
            color: '#000000',
            fontFamily: 'Segoe-UI-VF',
          }}
        >
          {entityValue}
        </div>
        <div
          className="font-primary-regular"
          style={{
            fontSize: '12px',
            fontWeight: '400',
            color: '#000000',
            fontFamily: 'Segoe-UI-VF',
          }}
        >
          is avaialable
        </div>
      </>
    );
  };

  const embeddedSignupLink = generateEmbeddedSignupLinkResponse?.data?.esLink;

  const renderIcons = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          marginBottom: '36px',
        }}
      >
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
      numStr = "+" + numStr;
      
      // Add spacing after first two digits
      numStr = numStr.substring(0, 3) + " " + numStr.substring(3);
    }
    
    return numStr;
  }
  

  const renderFirmDetails = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          boxSizing: 'border-box',
          marginBottom: '24px',
          width: '400px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '120px' }} className="font-14-regular-primary">
              Firm Name:
            </div>
            <div className="font-14-bold-tertiary">
              {workspaceDetails?.businessDetails?.companyName || ''}{' '}
              <img
                src={SHARED_SVGS.AcceptTick}
                width={12}
                height={12}
                style={{ marginLeft: '2px' }}
                alt="edit-icon"
              />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '120px' }} className="font-14-regular-primary">
              Mobile Number:
            </div>
            <div className="font-14-bold-tertiary">
              {formatPhoneNumber(userData?.mobile || '')}{' '}
              <img
                src={SHARED_SVGS.AcceptTick}
                width={12}
                height={12}
                style={{ marginLeft: '2px' }}
                alt="edit-icon"
              />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '120px' }} className="font-14-regular-primary">
              Email ID:
            </div>
            <div className="font-14-bold-tertiary">
              {workspaceDetails?.businessDetails?.companyEmail || ''}{' '}
              <img
                src={SHARED_SVGS.AcceptTick}
                width={12}
                height={12}
                style={{ marginLeft: '2px' }}
                alt="edit-icon"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'40%'}>
      <div className="add-waba-account-drawer">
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
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '12px',
            boxSizing: 'border-box',
            border: '1px solid #D9D9D9',
            borderRadius: '12px',
            height: '100%',
            background: 'white',
          }}
        >
          {renderIcons()}

          <div
            style={{
              marginBottom: '10px',
            }}
            className="font-16-bold-tertiary"
          >
            WABA Creation
          </div>
          <div
            className="font-14-regular-primary"
            style={{
              marginBottom: '36px',
              marginRight: '36px',
              marginLeft: '36px',
              textAlign: 'center',
            }}
          >
            To register a WABA number, a Facebook Business Manager and a
            Whatsapp Business Account are required.Both can be created during
            embedded signup.
          </div>
          <div
            style={{
              marginRight: '38px',
              marginLeft: '38px',
              width: '400px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              boxSizing: 'border-box',
            }}
            className="font-14-regular-primary"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                boxSizing: 'border-box',
              }}
            >
              Choose the Service provider
            </div>
          </div>
          <div
            style={{
              marginBottom: '32px',
              width: '100%',
              paddingRight: '38px',
              paddingLeft: '38px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
            }}
          >
            <ZoSelect
              // title="Choose the Service Provider"
              // titleClassName="font-14-regular-primary"
              options={[]}
              required={true}
              disabled={true}
              value={''}
              placeholder="Redington"
              onSelectValue={() => {}}
              // value={value}
              customZoContainerStyle={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxSizing: 'border-box',
              }}
              customInputStyle={{
                width: '400px',
                backgroundColor: '#F0F0F0',
              }}
            />
          </div>
          {renderFirmDetails()}
          {/* <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 0px',
            }}
          >
            {renderEntityIsAvailable(
              workspaceDetails?.businessDetails?.companyName || '',
              'Firm Name'
            )}
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 0px',
            }}
          >
            {renderEntityIsAvailable(userData?.mobile || '', 'Mobile Number')}
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 0px',
              marginBottom: '32px',
            }}
          >
            {renderEntityIsAvailable(
              workspaceDetails?.businessDetails?.companyEmail || '',
              'Email ID'
            )}
          </div> */}
          <div>
            <div>
              {/* {embeddedSignupLink && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px',
                    backgroundColor: '#F0F0F0',
                    borderRadius: '4px',
                    width: 'fit-content',
                  }}
                >
                  <div
                    className="font-primary-regular"
                    style={{ fontSize: '14px', color: '#000000' }}
                  >
                    {embeddedSignupLink}
                  </div>
                  <img
                    src={Z_SVGS.Copy}
                    alt="copy-link"
                    width={16}
                    height={16}
                    style={{ cursor: 'pointer' }}
                    onClick={() =>
                      navigator.clipboard.writeText(embeddedSignupLink)
                    }
                  />
                </div>
              )} */}
              {embeddedSignupLink && (
                <EmbeddedLinkCard link={embeddedSignupLink} />
              )}
            </div>
            {!embeddedSignupLink && (
              <ZoButton
                variant="primary"
                label="Generate Link"
                style={{ width: '400px' }}
                onClick={() => {
                  generateEmbeddedSignupLink({
                    sellerWorkspaceId: sellerWorkspaceId,
                  });
                  isChecklistSidebarRendering &&
                    dispatch(
                      updateChecklistItemCompleted('Generate WABA Link')
                    );
                  dispatch(updateActiveChecklistTaskItem('WABA Sign Up'));
                }}
                type="button"
              />
            )}
          </div>
        </div>
      </div>
    </DrawerWrapperNew>
  );
};

export default WabaSetupDrawer;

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
  wabaSetupStarted: boolean;
  setWabaSetupStarted: (value: boolean) => void;
  wabaSetupDone: boolean;
  wabaSetupFailed: boolean;
  setWabaSetupDone: (value: boolean) => void;
  setWabaSetupFailed: (value: boolean) => void;
}

export const WabaSetupDrawer: React.FC<WabaSetupDrawerProps> = ({
  isOpen,
  onClose,
  wabaSetupStarted,
  setWabaSetupStarted,
  wabaSetupDone,
  wabaSetupFailed,
  setWabaSetupDone,
  setWabaSetupFailed
}) => { 
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const workspaceDetails = useAppSelector(getWorkspace);
  const userData = useAppSelector(getUserData);
  const [generateEmbeddedSignupLink, generateEmbeddedSignupLinkResponse] =
    useLazyGenerateEmbeddedSignupLinkQuery();

  const isChecklistSidebarRendering = useAppSelector(getShowChecklistSidebar);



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

  const renderLoader = () => {
    return (
    <div className='waba-setup-loader-container' style={{ marginBottom: '16px'}}>
 <div className='waba-setup-loader-container-loader'>
 
 </div>
    </div>
    );
  };

  const renderSuccessIcon = () => {
    return (
      <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <img src={SHARED_SVGS.SuccessTick} width={80} height={80} alt="success-icon" />
      </div>
    );
  };

  const renderFailedIcon = () => {
    return (
      <div style={{ marginBottom: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <img src={SHARED_PNGS.FailedImage} width={120} height={120} alt="failed-icon" />
      </div>
    );
  };
  
  const renderFailedButtons = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '16px'}}>
       
        <ZoButton variant="secondary" label="Close" style={{ width: '200px', marginTop: '48px' }} onClick={() => {
          onClose();
        }} />
         <ZoButton variant="primary" label="Try Again" style={{ width: '200px', marginTop: '48px' }} onClick={() => {
          setWabaSetupStarted(false);
          setWabaSetupDone(false);
          setWabaSetupFailed(false);
        }} />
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
          {wabaSetupStarted && renderLoader()}
          {wabaSetupDone && renderSuccessIcon()}
          {wabaSetupFailed && renderFailedIcon()}
          <div
            style={{
              marginBottom: '10px',
            }}
            className={`font-16-bold-tertiary ${wabaSetupStarted ? 'font-16-bold-tertiary-waba-setup-started' : ''}`}
          >
            {wabaSetupStarted ? 'WABA Creation in progress...' : wabaSetupDone ? 'WABA account created successfully!' : wabaSetupFailed ? 'WABA Account Creation Failed!' : 'WABA Creation'}
          </div>
         {!wabaSetupDone && <div
            className="font-14-regular-primary"
            style={{
              marginBottom: '36px',
              marginRight: '36px',
              marginLeft: '36px',
              textAlign: 'center',
              width: '400px',
            }}
          >
           {wabaSetupStarted   ? 'The setup is continuing in a new tab. Please follow the steps there to complete your WABA embedded sign up.' : wabaSetupFailed ? 'Click on try again to start the setup again.' : 'To register a WABA number, a Facebook Business Manager and a Whatsapp Business Account are required.Both can be created during embedded signup.'}
          </div>}
          {!wabaSetupStarted && !wabaSetupDone && !wabaSetupFailed && <div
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
          </div>}
         {!wabaSetupStarted && !wabaSetupDone && !wabaSetupFailed && <div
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
          </div>}
          {!wabaSetupStarted && !wabaSetupDone && !wabaSetupFailed && renderFirmDetails()}
          
          {embeddedSignupLink && !wabaSetupStarted && !wabaSetupDone && (
                <EmbeddedLinkCard onClick={() => {
                  setWabaSetupStarted(true);
                }} link={embeddedSignupLink} />
              )}
              {wabaSetupFailed && renderFailedButtons()}
              {!wabaSetupFailed && <ZoButton
                variant="primary"
                label= {wabaSetupDone ? 'Done' : 'Generate Link'}
                style={{ width: '400px', marginTop: '48px' }}
                onClick={() => {
                 if(!wabaSetupDone){
                  generateEmbeddedSignupLink({
                    sellerWorkspaceId: sellerWorkspaceId,
                  });
                  isChecklistSidebarRendering &&
                    dispatch(
                      updateChecklistItemCompleted('Generate WABA Link')
                    );
                  dispatch(updateActiveChecklistTaskItem('WABA Sign Up'));}
                 else {
                  onClose();
                } 
              } }
                type="button"
              />}
            
         
        </div>
      </div>
    </DrawerWrapperNew>
  );
};

export default WabaSetupDrawer;

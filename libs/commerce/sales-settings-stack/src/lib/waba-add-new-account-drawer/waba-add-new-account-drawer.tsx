import React from 'react';
import { Spinner } from '@zonofi/commerce-common';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { DrawerWrapperNew, ZoButton, ZoSelect } from '@zonofi/zo-components';
import './waba-add-new-account-drawer.scss';
import {
  dispatch,
  getActiveChecklistItemIndex,
  getPrincipalWorkspaceDetails,
  getShowChecklistSidebar,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  updateActiveChecklistItemIndex,
  useAppSelector,
  useLazyGenerateEmbeddedSignupLinkQuery,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

interface WabaAddNewAccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WabaAddNewAccountDrawer: React.FC<
  WabaAddNewAccountDrawerProps
> = ({ isOpen, onClose }) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const workspaceDetails = useAppSelector(getWorkspace);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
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

  return (
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'30%'}>
      <div className="add-waba-account-drawer">
        <div className="add-waba-account-drawer-header">
          <span className="add-waba-account-drawer-header-name font-primary-semibold">
            Add WABA Account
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
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            padding: '20px',
            height: '100%',
            background: 'white',
          }}
        >
          <div
            style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#000000',
              marginBottom: '10px',
              fontFamily: 'Segoe-UI-VF',
            }}
            className="font-primary-regular"
          >
            Please provide your business Details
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
            Please provie your business details, we will create your account
          </div>
          <div
            style={{
              fontSize: '12px',
              fontWeight: '400',
              color: '#000000',
              marginBottom: '8px',
              fontFamily: 'Segoe-UI-VF',
            }}
            className="font-primary-regular"
          >
            Service provider
          </div>
          <div style={{ marginBottom: '32px', width: '100%' }}>
            <ZoSelect
              title="Service Provider"
              options={[]}
              required={true}
              disabled={true}
              value={''}
              placeholder="Redington"
              onSelectValue={() => {}}
              // value={value}
              customInputStyle={{
                width: '80%',
                backgroundColor: '#F0F0F0',
              }}
            />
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
          </div>
          <div>
            <div>
              {embeddedSignupLink && (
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
              )}
            </div>
            {!embeddedSignupLink && (
              <ZoButton
                variant="primary"
                label="Generate Link"
                onClick={() => {
                  generateEmbeddedSignupLink({
                    sellerWorkspaceId: sellerWorkspaceId,
                  });
                  isChecklistSidebarRendering &&
                    (() => {
                      dispatch(
                        updateActiveChecklistItemIndex(
                          activeChecklistItemIndex + 1
                        )
                      );
                    })();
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

export default WabaAddNewAccountDrawer;

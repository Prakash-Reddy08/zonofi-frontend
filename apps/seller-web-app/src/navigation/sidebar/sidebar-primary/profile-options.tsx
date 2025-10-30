import React, { useMemo, useState } from 'react';
import {
  ALL_ROUTES,
  SUPPORT_USER_ROUTES,
  formatPhoneNumber,
} from '@zonofi/shared';
import { PopoverItem } from '../popover-item';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  getUserData,
  getWorkspace,
  switchUserDataToSupperUserData,
  logOut,
  useAppSelector,
  useGetLoggedInUserType,
  clearWorkspaceData,
  dispatch,
  useLogoutMutation,
  getIsLoggedInOnBehalf,
  getEvents,
  clearDataOnWorkspaceSwitch,
} from '@zonofi/seller-rtk-store';
import { AccountIcon } from '@zonofi/seller-components';
import { isEmpty } from 'lodash';
import { useNavigate, useLocation } from 'react-router-dom';
import { usePubNub } from 'pubnub-react';
import { Tooltip } from '../tooltip';

type AnchorType = 'help' | 'profile';

declare global {
  interface Window {
    Intercom: any;
    intercomSettings?: any;
  }
}

export interface ProfileOptionsProps {
  onOpenFeed: () => void;
}

export const ProfileOptions: React.FC<ProfileOptionsProps> = ({
  onOpenFeed,
}) => {
  const pubnub = usePubNub();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState<
    Record<AnchorType, null | HTMLElement>
  >({ help: null, profile: null });
  const workspace = useAppSelector(getWorkspace);
  const user = useAppSelector(getUserData);
  const loggedInUserType = useGetLoggedInUserType();
  const [logout] = useLogoutMutation();
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);
  const events = useAppSelector(getEvents);
  const unreadNotifications = useMemo(
    () => events.some(({ isRead }) => isRead),
    [events]
  );
  const removeQueryParams = (url) => {
    try {
      const cleanUrl = new URL(url);
      return cleanUrl.origin + cleanUrl.pathname;
    } catch {
      return '';
    }
  };
  const cleanUrl = workspace?.profilePic
    ? removeQueryParams(workspace?.profilePic)
    : '';

  const handleOpen = (
    event: React.MouseEvent<HTMLElement, MouseEvent>,
    type: AnchorType
  ) => {
    setAnchorEl({ ...anchorEl, [type]: event.currentTarget });
  };

  const handleClose = (type: AnchorType) => {
    setAnchorEl({ ...anchorEl, [type]: null });
  };

  const workspaceRole =
    user?.workspaceRoles?.length > 1 && loggedInUserType === 'cfa'
      ? user?.workspaceRoles[0] === 'adm'
        ? `Admin/${user.workspaceRoles[1]}`
        : user.workspaceRoles[1]
      : user?.workspaceRoles?.length > 0 && user?.workspaceRoles[0] === 'adm'
      ? 'ADMIN'
      : !isEmpty(user?.workspaceRoles)
      ? user?.workspaceRoles[0]
      : '';

  const onProfileClick = () => {
    handleClose('profile');
    navigate(ALL_ROUTES['FIRM_DETAILS'].path);
  };

  const onDownloadApp = () => {
    window.open(
      'https://play.google.com/store/apps/details?id=com.zotok&pcampaignid=web_share',
      '_blank'
    );
  };

  const onLogout = () => {
    if (!isLoggedInOnBehalf) {
      logout();
      dispatch(logOut());
      navigate('/login');
    } else {
      clearDataOnWorkspaceSwitch();
      dispatch(clearWorkspaceData());
      dispatch(switchUserDataToSupperUserData());
      navigate(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
    }
    pubnub.unsubscribeAll();
  };
  console.log('zsvgs', Z_SVGS);
  const location = useLocation();
  return (
    <div className="profile-options">
      <div
        onClick={() => {
          navigate(ALL_ROUTES.JTBD_PAGE.path);
        }}
        className={
          location.pathname === ALL_ROUTES.JTBD_PAGE.path ? 'is-selected' : ''
        }
      >
        <img
          src={Z_SVGS.Book}
          alt="book"
          height={'24px'}
          width={'24px'}
          style={{ cursor: 'pointer' }}
        />
      </div>
      {/* <div
        onClick={() => {
          navigate(ALL_ROUTES.JTBD_PAGE.path);
        }}
      >
        <Z_SVGS.Help
          color="#DCDFE4"
          height={'24px'}
          width={'24px'}
          cursor="pointer"
        />
      </div> */}
      <PopoverItem
        anchorEl={anchorEl.help}
        trigger={
          <div className="needHelp" onClick={(e) => handleOpen(e, 'help')}>
            {/* <Z_SVGS.Help
              color="#DCDFE4"
              height={'24px'}
              width={'24px'}
              cursor="pointer"
            /> */}
          </div>
        }
        handleOpen={(e) => handleOpen(e, 'help')}
        handleClose={() => handleClose('help')}
      >
        <div className="needhelp-content primary-font-regular">
          <div className="needhelp-header">
            <div className="primary-font-semibold main-text">Need Help?</div>
            <div className="sub-text">
              For detailed assistance, you can chat with ZöAI, message us on
              WhatsApp, or reach out via email.
            </div>
          </div>

          <div className="profile-divider" />

          <div className="needhelp-body">
            <div className="needatalink">
              <a
                target="_blank"
                rel="noreferrer"
                href="mailto:support@zotok.ai"
              >
                <img src={Z_SVGS.EmailIcon} alt="" />
                support@zotok.ai
              </a>
            </div>
            <div className="needatalink">
              <a
                target="_blank"
                rel="noreferrer"
                href="https://wa.me/916301144640"
              >
                <img src={Z_SVGS.WhatsAppIcon} alt="" />
                +91 6301144640
              </a>
            </div>
            <div
              className="needatalink"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                if (window.Intercom && typeof window.Intercom === 'function') {
                  try {
                    window.Intercom('show');
                  } catch (error) {
                    console.error('Error opening Intercom:', error);
                  }
                } else {
                  console.warn('Intercom is not available yet');
                  alert(
                    'Chat support is loading. Please try again in a moment.'
                  );
                }
              }}
            >
              <a>
                <img src={Z_SVGS.ZotokIcon} alt="" />
                Chat with ZöAi
              </a>
            </div>
          </div>

          <div className="profile-divider" />

          <div className="needhelp-footer">
            <div className="footer-link">
              <a target="_blank" rel="noreferrer" href="/admin/privacyPolicy">
                <span className="left">
                  <img src={Z_SVGS.DetailsIcon} alt="" />
                  Privacy Policy
                </span>
                <span className="right">
                  <img src={Z_SVGS.DownloadApp} alt="" />
                </span>
              </a>
            </div>
            <div className="footer-link">
              <a
                target="_blank"
                rel="noreferrer"
                href="/admin/termsAndConditions"
              >
                <span className="left">
                  <img src={Z_SVGS.DetailsIcon} alt="" />
                  Terms and Conditions
                </span>
                <span className="right">
                  <img src={Z_SVGS.DownloadApp} alt="" />
                </span>
              </a>
            </div>
            <div className="footer-link">
              <a
                target="_blank"
                rel="noreferrer"
                href="/admin/cancellationRefundPolicy"
              >
                <span className="left">
                  <img src={Z_SVGS.DetailsIcon} alt="" />
                  Cancellation, Refund & Pricing Policy
                </span>
                <span className="right">
                  <img src={Z_SVGS.DownloadApp} alt="" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </PopoverItem>

      {!['super-admin', 'support'].includes(loggedInUserType) && (
        <Tooltip title="Feeds">
          <img
            onClick={onOpenFeed}
            color="#DCDFE4"
            height={'24px'}
            width={'24px'}
            src={unreadNotifications ? Z_SVGS.UnReadBellIcon : Z_SVGS.BellIcon}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        </Tooltip>
      )}
      <PopoverItem
        anchorEl={anchorEl.profile}
        trigger={
          !isEmpty(cleanUrl) ? (
            <img
              alt="profilePhoto"
              src={cleanUrl}
              width={'24px'}
              height={'24px'}
              style={{ border: '1px solid white', borderRadius: '50%' }}
            />
          ) : (
            <AccountIcon height={24} width={24} activeColor={'#DCDFE4'} />
          )
        }
        handleOpen={(e) => handleOpen(e, 'profile')}
        handleClose={() => handleClose('profile')}
      >
        <div className="profile-content">
          <div className="profile-section user-section">
            {!isEmpty(cleanUrl) && (
              <img
                alt="profilePhoto"
                src={cleanUrl}
                width={'34px'}
                height={'34px'}
                style={{
                  border: '1px solid white',
                  borderRadius: '50%',
                }}
              />
            )}
            <div>
              <div className="primary-font-semibold main-text">
                {user?.firstName || workspace?.spaceName}
              </div>
              <div className="primary-font-regular sub-text">
                {`${formatPhoneNumber(user?.mobile)}`}
              </div>
              <div className="role-tag">
                <div className="primary-font-bold tag-text">
                  {workspaceRole}
                </div>
              </div>
            </div>
          </div>
          <div className="profile-divider" />
          <Item text="Profile" icon={Z_SVGS.Profile} onClick={onProfileClick} />
          <Item
            text="Download Mobile App"
            icon={Z_SVGS.DownloadApp}
            onClick={onDownloadApp}
          />
          <div className="profile-divider" />
          <Item
            className="logout-text"
            text="Logout"
            icon={Z_SVGS.LogoutCircleRed}
            onClick={onLogout}
          />
        </div>
      </PopoverItem>
    </div>
  );
};

const Item: React.FC<{
  text: string;
  icon: string;
  onClick: () => void;
  className?: string;
}> = ({ className = 'item-text', text, icon, onClick }) => {
  return (
    <div className="profile-section section-item" onClick={onClick}>
      <div className={`primary-font-regular ${className}`}>{text}</div>
      <img alt={text} src={icon} width={'20px'} height={'20px'} />
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { ALL_ROUTES, Strings, SUPPORT_USER_ROUTES } from '@zonofi/shared';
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
} from '@zonofi/seller-rtk-store';
import { AccountIcon } from '@zonofi/seller-components';
import { isEmpty } from 'lodash';
import { useNavigate } from 'react-router-dom';
import { usePubNub } from 'pubnub-react';
import { Tooltip } from '../tooltip';

type AnchorType = 'help' | 'profile';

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
      dispatch(clearWorkspaceData());
      dispatch(switchUserDataToSupperUserData());
      navigate(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
    }
    pubnub.unsubscribeAll();
  };

  return (
    <div className="profile-options">
      <PopoverItem
        anchorEl={anchorEl.help}
        trigger={
          <Tooltip title="Help">
            <Z_SVGS.Help
              color="#DCDFE4"
              height={'24px'}
              width={'24px'}
              cursor="pointer"
            />
          </Tooltip>
        }
        handleOpen={(e) => handleOpen(e, 'help')}
        handleClose={() => handleClose('help')}
      >
        <div className="help-content">
          <span className="heading-text primary-font-semibold">
            Contact us:
          </span>
          <div className="content-row">
            <span className="content-text">{`Email: ${Strings.ZONO_DIGITAL_EMAIL}`}</span>
            <Copy text={Strings.ZONO_DIGITAL_EMAIL} />
          </div>
          <div className="content-row">
            <span className="content-text">{`Phone: ${Strings.ZONO_DIGITAL_CONTACT}`}</span>
            <Copy text={Strings.ZONO_DIGITAL_CONTACT} />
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
          !isEmpty(workspace?.profilePic) ? (
            <img
              alt="profilePhoto"
              src={workspace?.profilePic}
              width={'24px'}
              height={'24px'}
              style={{ border: '1px solid white', borderRadius: '50%' }}
            />
          ) : (
            <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 32 32"
          >
            <g transform="translate(-1019 -20)">
              <rect
                width={'24'}
                height={'24'}
                transform="translate(1019 20)"
                fill="#fff"
                opacity="0"
              />
              <path
                d="M16,4A12,12,0,1,0,28,16,12.014,12.014,0,0,0,16,4Zm0,1.8A10.2,10.2,0,1,1,5.8,16,10.186,10.186,0,0,1,16,5.8Zm0,3a3.573,3.573,0,0,0-2.7,1.146,3.788,3.788,0,0,0,0,4.908,3.748,3.748,0,0,0,5.4,0,3.788,3.788,0,0,0,0-4.908A3.573,3.573,0,0,0,16,8.8Zm0,1.8a1.658,1.658,0,0,1,1.352.541,1.993,1.993,0,0,1,0,2.517A1.658,1.658,0,0,1,16,14.2a1.658,1.658,0,0,1-1.352-.541,1.993,1.993,0,0,1,0-2.517A1.658,1.658,0,0,1,16,10.6Zm-4.044,6.6A1.97,1.97,0,0,0,10,19.156v.649a3.563,3.563,0,0,0,1.828,2.914A7.753,7.753,0,0,0,16,23.8a7.753,7.753,0,0,0,4.172-1.082A3.563,3.563,0,0,0,22,19.805v-.649A1.97,1.97,0,0,0,20.044,17.2Zm0,1.8h8.088a.144.144,0,0,1,.156.156v.649a1.781,1.781,0,0,1-1,1.4A6.068,6.068,0,0,1,16,22a6.068,6.068,0,0,1-3.2-.8,1.781,1.781,0,0,1-1-1.4v-.649A.144.144,0,0,1,11.956,19Z"
                transform="translate(1019 20)"
                fill={ '#DCDFE4'}
              />
            </g>
          </svg>
          )
        }
        handleOpen={(e) => handleOpen(e, 'profile')}
        handleClose={() => handleClose('profile')}
      >
        <div className="profile-content">
          <div className="profile-section user-section">
            {!isEmpty(workspace?.profilePic) && (
              <img
                alt="profilePhoto"
                src={workspace?.profilePic}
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
                {`+${workspace?.user?.mobile?.slice(1,3)} ${workspace?.user?.mobile?.slice(3)}`}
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

const Copy: React.FC<{ text: string }> = ({ text }) => {
  const handleCopy = async (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div
      onClick={() => handleCopy(text)}
      style={{
        height: '20px',
        width: '20px',
        marginLeft: '5px',
        marginTop: '5px',
        cursor: 'pointer',
      }}
    >
      <img src={Z_SVGS.Copy} alt="copy" style={{ height: 16, width: 13 }} />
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

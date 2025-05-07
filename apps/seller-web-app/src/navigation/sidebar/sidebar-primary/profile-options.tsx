import React, { useMemo, useState, PropsWithChildren } from 'react';
import {
  ALL_ROUTES,
  Tooltip as SharedTooltip,
  Strings,
  SUPPORT_USER_ROUTES,
} from '@zonofi/shared';
import { PopoverItem } from '../popover-item';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { tooltipClasses } from '@mui/material';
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
            <AccountIcon height={24} width={24} activeColor={'#DCDFE4'} />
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
                {`+${user?.mobile?.slice(1, 3)} ${user?.mobile?.slice(3)}`}
              </div>
              <div>
                <div className="role-tag">
                  <div className="primary-font-bold tag-text">
                    {workspaceRole}
                  </div>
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

type TooltipProps = PropsWithChildren<{
  title: string;
}>;

const Tooltip: React.FC<TooltipProps> = React.memo(({ title, children }) => {
  return (
    <SharedTooltip
      slotProps={{
        popper: {
          sx: {
            [`&.${tooltipClasses.popper}[data-popper-placement*="right"] .${tooltipClasses.tooltip}`]:
              {
                marginLeft: '0px',
              },
          },
        },
      }}
      placement="right"
      title={title}
    >
      <React.Fragment>{children}</React.Fragment>
    </SharedTooltip>
  );
});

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
      <div className={className}>{text}</div>
      <img alt={text} src={icon} width={'20px'} height={'20px'} />
    </div>
  );
};

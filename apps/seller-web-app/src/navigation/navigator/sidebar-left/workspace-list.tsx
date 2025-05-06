import { AccountIcon } from '@zonofi/seller-components';
import {
  Workspace,
  clearDataOnWorkspaceSwitch,
  clearSession,
  clearWorkspaceData,
  dispatch,
  getEvents,
  getIsLoggedInOnBehalf,
  getRefreshToken,
  getToken,
  getUserData,
  getWorkspace,
  getWorkspaces,
  logOut,
  removeEvents,
  selectWorkspace,
  switchUserDataToSupperUserData,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetUserPermissionsQuery,
  useLogoutMutation,
  useRegenerateTokenMutation,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  Avatar,
  Strings,
  SUPPORT_USER_ROUTES,
  ThemeContext,
  Tooltip as SharedTooltip,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Image, TouchableOpacity } from 'react-native';
import { useNavigate } from 'react-router-dom';
import _, { isEmpty } from 'lodash';
import { Z_SVGS } from '@zonofi/seller-design-system';
import './side-bar.scss';
import { Popover } from '@mui/material';
import { tooltipClasses } from '@mui/material/Tooltip';
import { usePubNub } from 'pubnub-react';

export const WorkspaceList: React.FC<{ onOpenFeed: () => void }> = ({
  onOpenFeed,
}) => {
  const pubnub = usePubNub();
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const user = useAppSelector(getUserData);
  const loggedInUserType = useGetLoggedInUserType();
  const [logout] = useLogoutMutation();
  const workspaces = useAppSelector(getWorkspaces);
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = workspace.id;
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);

  const events = useAppSelector(getEvents);

  const [regenerateToken, regenerateTokenResponse] =
    useRegenerateTokenMutation();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const token = useAppSelector(getToken) || '';
  const refreshToken = useAppSelector(getRefreshToken) || '';

  const onWorkspaceSwitch = (workspace: Workspace) => {
    dispatch(selectWorkspace(workspace));
    dispatch(clearSession());
    dispatch(removeEvents());
    navigate(ALL_ROUTES.HOME_PAGE.path);
  };

  useEffect(() => {
    if (
      !['support', 'super-admin'].includes(loggedInUserType) &&
      !isEmpty(workspaceId)
    ) {
      regenerateToken({
        token,
        refreshToken,
        workspaceId,
      });
    }
  }, [workspaceId]);
  useEffect(() => {
    if (regenerateTokenResponse && regenerateTokenResponse?.isSuccess) {
      getUserPermissions();
      clearDataOnWorkspaceSwitch();
    }
  }, [regenerateTokenResponse]);

  const unreadNotifications = useMemo(
    () => events.some(({ isRead }) => isRead),
    [events]
  );
  const [anchorEl, setAnchorEl] = useState(null);
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const handleTooltipOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const profileOpen = Boolean(profileAnchorEl);
  const handleCopy = async (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const renderCopy = (text) => (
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
      <Image source={{ uri: Z_SVGS.Copy, width: 13, height: 16 }} />
    </div>
  );

  const IconText = (text, textColor, svgIcon, onClick) => {
    return (
      <div className="side-bar-icon-text" onClick={() => onClick()}>
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '14px',
            color: textColor,
          }}
        >
          {text}
        </span>
        <img alt="logout" src={svgIcon} width={'20px'} height={'20px'} />
      </div>
    );
  };

  const onLogoutClick = () => {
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

  const onProfileClick = () => {
    setProfileAnchorEl(null);
    navigate(ALL_ROUTES['FIRM_DETAILS'].path);
  };

  const onClikDownload = () => {
    window.open(
      'https://play.google.com/store/apps/details?id=com.zotok&pcampaignid=web_share',
      '_blank'
    );
  };

  return (
    <div className="side-bar-icons-con">
      <Tooltip title="Help">
        <Z_SVGS.Help
          onClick={handleTooltipOpen}
          color="#DCDFE4"
          height={'24px'}
          width={'24px'}
          cursor="pointer"
        />
      </Tooltip>
      <Popover
        id={open ? 'simple-popover' : undefined}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'center',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'center',
          horizontal: 'left',
        }}
        open={open}
        onClose={handlePopoverClose}
        style={{
          top: '8px',
          left: '12px',
        }}
      >
        <div
          className="side-bar-help-icon-con"
          style={{ padding: '12px 14px' }}
        >
          <span
            style={{
              color: theme.text.primary,
              fontSize: '16px',
              ...theme.fontConfig.semiBold,
            }}
          >
            Contact us:
          </span>
          <div
            style={{
              display: 'flex',
              gap: '4px',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                color: theme.text.primary,
                fontSize: '14px',
                ...theme.fontConfig.regular,
              }}
            >
              Email:
            </span>
            <span
              style={{
                color: theme.text.primary,
                fontSize: '14px',
                fontFamily: theme.fontConfig.regular.fontFamily,
                ...theme.fontConfig.regular,
              }}
            >
              {Strings.ZONO_DIGITAL_EMAIL}
            </span>
            {renderCopy(Strings.ZONO_DIGITAL_EMAIL)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span
              style={{
                color: theme.text.primary,
                fontSize: '14px',
                ...theme.fontConfig.regular,
              }}
            >
              Phone:
            </span>
            <span
              style={{
                color: theme.text.primary,
                fontSize: '14px',
                fontFamily: theme.fontConfig.regular.fontFamily,
                ...theme.fontConfig.regular,
              }}
            >
              {Strings.ZONO_DIGITAL_CONTACT}
            </span>
            {renderCopy(Strings.ZONO_DIGITAL_CONTACT)}
          </div>
        </div>
      </Popover>
      <Tooltip title="Feeds">
        {unreadNotifications ? (
          <img
            onClick={() => onOpenFeed()}
            color="#DCDFE4"
            height={'24px'}
            width={'24px'}
            src={Z_SVGS.UnReadBellIcon}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        ) : (
          <img
            onClick={() => onOpenFeed()}
            src={Z_SVGS.BellIcon}
            height={'24px'}
            width={'24px'}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        )}
      </Tooltip>
      {workspaces?.map((workspace: Workspace, key) => {
        return (
          <TouchableOpacity
            key={key}
            style={{
              justifyContent: 'center',
            }}
            onPress={() => onWorkspaceSwitch(workspace)}
            disabled={workspaces.length < 2}
          >
            <Avatar
              title={workspace?.spaceName}
              profileUrl={workspace?.profilePic}
            />
          </TouchableOpacity>
        );
      })}
      <Tooltip title="Profile">
        <div
          style={{ cursor: 'pointer' }}
          onClick={(e) => setProfileAnchorEl(e.currentTarget)}
        >
          {!_.isEmpty(workspace?.profilePic) ? (
            <img
              alt="profilePhoto"
              src={workspace?.profilePic}
              width={'24px'}
              height={'24px'}
              style={{ border: '1px solid white', borderRadius: '50%' }}
            />
          ) : (
            <AccountIcon height={24} width={24} activeColor={'#DCDFE4'} />
          )}
        </div>
      </Tooltip>
      <Popover
        id={open ? 'simple-popover' : undefined}
        anchorEl={profileAnchorEl}
        anchorOrigin={{
          vertical: 'center',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'center',
          horizontal: 'left',
        }}
        open={profileOpen}
        onClose={() => setProfileAnchorEl(null)}
        style={{
          top: '8px',
          left: '8px',
        }}
      >
        <div className="side-bar-help-icon-con">
          <div className="side-bar-user-icon">
            {!_.isEmpty(workspace?.profilePic) && (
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
            <div className="side-bar-user-info">
              <span
                style={{
                  color: '#414854',
                  fontSize: '14px',
                  ...theme.fontConfig.medium,
                }}
              >
                {user?.firstName || workspaces?.[0]?.spaceName}
              </span>
              <span
                style={{
                  color: '#758195',
                  fontSize: '14px',
                  ...theme.fontConfig.regular,
                }}
              >
                {`+${user?.mobile?.slice(1, 3)} ${user?.mobile?.slice(3)}`}
              </span>
              <div style={{ width: 'fit-content' }}>
                <div
                  style={{
                    backgroundColor: '#DFFBEF',
                    borderColor: 'transparent',
                    borderRadius: '4px',
                    padding: '2px 4px',
                  }}
                >
                  <span
                    style={{
                      ...theme.fontConfig.bold,
                      fontSize: '12px',
                      color: '#249F6C',
                    }}
                  >
                    {user?.workspaceRoles?.length > 1 &&
                    loggedInUserType === 'cfa'
                      ? user?.workspaceRoles[0] === 'adm'
                        ? `Admin/${user.workspaceRoles[1]}`
                        : user.workspaceRoles[1]
                      : user?.workspaceRoles?.length > 0 &&
                        user?.workspaceRoles[0] === 'adm'
                      ? 'ADMIN'
                      : !_.isEmpty(user?.workspaceRoles)
                      ? user?.workspaceRoles[0]
                      : ''}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="side-bar-profile-divider" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {IconText('Profile', '#091E42', Z_SVGS.Profile, onProfileClick)}
            {IconText(
              'Download Mobile App',
              '#091E42',
              Z_SVGS.DownloadApp,
              () => onClikDownload()
            )}
          </div>
          <div className="side-bar-profile-divider" />
          {IconText('Logout', '#DD360C', Z_SVGS.LogoutCircleRed, onLogoutClick)}
        </div>
      </Popover>
    </div>
  );
};

interface TooltipProps {
  title: string;
  children: React.ReactElement<any, any>;
}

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
      {children}
    </SharedTooltip>
  );
});

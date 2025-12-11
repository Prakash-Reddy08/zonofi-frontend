import React, { Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import GetAppIcon from '@mui/icons-material/GetApp';
import { SVGS, TouchableOpacity } from '@zonofi/seller-hub';
import Logout from '../../../assets/svgs/logout.svg';
import { CurrentWorkspaceCard } from './current-workspace';
import { ReactComponent as PhoneIcon } from '@zonofi/svg-icons/phone-icon.svg';
import { ReactComponent as EmailIcon } from '@zonofi/svg-icons/envelope.svg';
import {
  APP_TYPE,
  dispatch,
  getAppType,
  getRefreshToken,
  updateSearchKey,
  useAppSelector,
  Workspace,
} from '@zonofi/zono-money-store';
import { DrawerItems } from './drawer-items';
import { CurrentUserCard } from './current-user';

interface DrawerViewProps {
  drawerItems: DrawerItems[];
  path: string;
  pathWithParams: string;
  workspace: Workspace;
  workspacesList: Workspace[];
  onDrawerItemPress: (
    route: string,
    label: string,
    actionType?: string
  ) => void;
  onLogOutPress: () => void;
  onCrossPress?: () => void;
  canInstall?: boolean;
  handleInstall?: () => void;
  onSwitchWorkspace?: () => void;
}

export const DrawerView: React.FC<DrawerViewProps> = ({
  drawerItems,
  path,
  pathWithParams,
  workspace,
  workspacesList,
  onDrawerItemPress,
  onLogOutPress,
  onCrossPress,
  canInstall,
  handleInstall,
  onSwitchWorkspace,
}) => {
  const navigate = useNavigate();
  const refreshToken = useAppSelector(getRefreshToken);
  const appType = useAppSelector(getAppType);

  return (
    <React.Fragment>
      <div className="side-drawer-root">
        <div className="side-drawer-header">
          {appType === APP_TYPE.FIELDS_OPS ? (
            <CurrentUserCard />
          ) : (
            <CurrentWorkspaceCard workspace={workspace} />
          )}
          <IconButton onClick={onCrossPress} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </div>

        {refreshToken && workspacesList?.length > 0 && (
          <TouchableOpacity
            className="side-drawer-workspaces"
            onPress={onSwitchWorkspace}
          >
            <img src={SVGS.Synchronize} alt="" />
            <span className="side-drawer-workspaces--text font-semibold">
              Switch Workspace
            </span>
          </TouchableOpacity>
        )}

        <div className="side-drawer-divider" />

        <div className="side-drawer-list">
          {drawerItems.map(
            ({
              icon,
              label,
              route,
              children = [],
              isExpanded,
              sublabel,
              actionType,
            }) => (
              <Fragment key={label}>
                <div
                  className="side-drawer-list-item font-semibold"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = 'transparent')
                  }
                  onClick={() =>
                    onDrawerItemPress(route as string, label, actionType)
                  }
                >
                  <div className="side-drawer-list-item-label">
                    <img src={icon} alt={label} />
                    <div>
                      <span>{label}</span>
                      {sublabel && (
                        <div className="side-drawer-list-item-sub-label font-regular">
                          {sublabel}
                        </div>
                      )}
                    </div>
                  </div>
                  {children.length > 0 && (
                    <img
                      src={isExpanded ? SVGS.ArrowUp : SVGS.ArrowDown}
                      className="side-drawer-header--check"
                    />
                  )}
                </div>

                {isExpanded && (
                  <div className="side-drawer-list-child">
                    {children.map(
                      ({ label: childLabel, route: childRoute, fullMatch }) => {
                        const isActive = fullMatch
                          ? childRoute === pathWithParams
                          : childRoute === path;
                        return (
                          <div
                            key={childLabel}
                            className="side-drawer-list-child-item font-regular"
                            style={isActive ? { borderLeftColor: 'white' } : {}}
                            onClick={() => {
                              if (childRoute) {
                                navigate(childRoute);
                                onCrossPress?.();
                                dispatch(updateSearchKey(''));
                              }
                            }}
                          >
                            {childLabel}
                          </div>
                        );
                      }
                    )}
                  </div>
                )}
              </Fragment>
            )
          )}
        </div>
      </div>

      <div className="side-drawer-footer font-regular">
        <div className="side-drawer-list">
          {canInstall && (
            <div className="install-btn font-semibold" onClick={handleInstall}>
              <GetAppIcon height={20} width={20} />
              Install as App
            </div>
          )}
        </div>

        <div className="logout-btn font-semibold" onClick={onLogOutPress}>
          <img src={Logout} alt="logout icon" height={20} width={20} />
          Logout
        </div>

        <div className="side-drawer-divider" />
        <div className="contact-container">
          <div className="side-drawer-contact-label">Contact Us</div>
          <div className="contact-row">
            <PhoneIcon height={16} width={16} />
            <a href="tel:+917893051518" className="side-drawer-contact-link">
              +91 - 7893051518
            </a>
            |
            <EmailIcon height={16} width={16} />
            <a
              href="mailto:support@zotok.ai"
              className="side-drawer-contact-link"
            >
              support@zotok.ai
            </a>
          </div>
          <div className="side-drawer-powered">
            Powered by <span>ZoTok</span>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

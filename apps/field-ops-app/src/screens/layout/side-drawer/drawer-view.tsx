import React from 'react';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { SVGS, TouchableOpacity } from '@zonofi/seller-hub';
import {
  dispatch,
  getRefreshToken,
  updateSearchKey,
  useAppSelector,
  Workspace,
} from '@zonofi/zono-money-store';
import { DrawerItems } from './drawer-items';
import { CurrentUserCard } from './current-user';
import { SideDrawerBase } from '@zonofi/mobile-web-common';

interface DrawerViewProps {
  drawerItems: DrawerItems[];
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
  workspacesList,
  onDrawerItemPress,
  onLogOutPress,
  onCrossPress,
  canInstall,
  handleInstall,
  onSwitchWorkspace,
}) => {
  const refreshToken = useAppSelector(getRefreshToken);

  return (
    <React.Fragment>
      <div className="side-drawer-root">
        <div className="side-drawer-header">
          <CurrentUserCard />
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
        <SideDrawerBase.List
          items={drawerItems}
          onItemPress={onDrawerItemPress}
          onClose={() => {
            onCrossPress?.();
            dispatch(updateSearchKey(''));
          }}
        />
      </div>

      <SideDrawerBase.Footer
        canInstall={canInstall}
        onLogout={onLogOutPress}
        onInstall={handleInstall}
      />
    </React.Fragment>
  );
};

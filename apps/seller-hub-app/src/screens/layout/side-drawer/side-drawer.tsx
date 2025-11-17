import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Drawer from '@mui/material/Drawer';

import {
  dispatch,
  getRefreshToken,
  getToken,
  getWorkspace,
  getWorkspaces,
  updateUserPermissions,
  updateWorkspace,
  useAppSelector,
  useLazyGetUserPermissionsQuery,
  useLogoutMutation,
  useRegenerateTokenMutation,
  Workspace,
  logOut,
  APP_TYPE,
  updateAppType,
  // getAppState,
} from '@zonofi/zono-money-store';

import { useInstaller } from '@zonofi/seller-hub';

import './side-drawer.scss';
import { isEmpty } from 'lodash';
import { DRAWER_ITEMS } from './drawer-items';
import { WorkspaceSwitcher } from './workspace-switcher';
import { DrawerView } from './drawer-view';

export const SideDrawer: React.FC<{ open?: boolean; onClose?: () => void }> = ({
  open = false,
  onClose,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentWorkspace = useAppSelector(getWorkspace);
  const workspacesList = useAppSelector(getWorkspaces);
  const token = useAppSelector(getToken) || '';
  const refreshToken = useAppSelector(getRefreshToken) || '';

  const [getUserPermissionsReq] = useLazyGetUserPermissionsQuery();
  const [regenerateToken] = useRegenerateTokenMutation();
  const [logoutApi] = useLogoutMutation();
  const { canInstall, handleInstall } = useInstaller();

  const [items, setItems] = useState(DRAWER_ITEMS);
  const [switchWorkspace, setSwitchWorkspace] = useState(false);
  const [loadingWorkspaceId, setLoadingWorkspaceId] = useState('');

  const currentPath = location.pathname;
  const currentPathWithParams = `${location.pathname}${location.search}`;

  const filteredWorkspaces = useMemo(() => {
    return workspacesList?.filter((w) => w.id !== currentWorkspace?.id);
  }, [workspacesList, currentWorkspace?.id]);

  // const currentApp = useAppSelector(getAppState)

  useEffect(() => {
    if (!open) return;
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (!item.children) return item;
        const activeChild = item.children.some(
          ({ route }) => route === currentPath
        );
        return { ...item, isExpanded: activeChild };
      })
    );
  }, [currentPath, open]);

  // useEffect(() => {
  //   if (loggedInUserType && loggedInUserType === 'sales') {
  //     setItems(FIELD_OPS_DRAWER_ITEMS);
  //   }
  // }, [loggedInUserType]);

  const onWorkspaceSelect = async (workspace: Workspace) => {
    setLoadingWorkspaceId(workspace.id);
    try {
      await regenerateToken({
        token,
        refreshToken,
        workspaceId: workspace.id,
      }).unwrap();
      dispatch(updateWorkspace(workspace));
      const response = await getUserPermissionsReq().unwrap();
      if (!isEmpty(response)) {
        dispatch(updateUserPermissions(response));
      }
    } finally {
      setLoadingWorkspaceId('');
      setSwitchWorkspace(false);
      onClose?.();
    }
  };

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } catch (e) {
      console.log('handleLogout', e);
    } finally {
      setTimeout(() => {
        dispatch(logOut());
        dispatch(updateAppType(APP_TYPE.SELLER_HUB));
      }, 100);
    }
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: '80vw',
          bgcolor: '#1A2B44',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '16px',
          height: '100dvh',
          boxSizing: 'border-box',
        },
      }}
    >
      {switchWorkspace ? (
        <WorkspaceSwitcher
          workspace={currentWorkspace as Workspace}
          workspacesList={filteredWorkspaces}
          workspaceId={loadingWorkspaceId}
          onBackPress={() => setSwitchWorkspace(false)}
          onWorkspacePress={(workspace) => onWorkspaceSelect(workspace)}
        />
      ) : (
        <DrawerView
          drawerItems={items}
          path={currentPath}
          pathWithParams={currentPathWithParams}
          workspace={currentWorkspace as Workspace}
          workspacesList={filteredWorkspaces}
          onDrawerItemPress={(route, label) => {
            if (route) {
              navigate(route);
              onClose?.();
            } else {
              setItems((prev) =>
                prev.map((x) =>
                  x.label === label ? { ...x, isExpanded: !x.isExpanded } : x
                )
              );
            }
          }}
          onCrossPress={onClose}
          canInstall={canInstall}
          handleInstall={handleInstall}
          onSwitchWorkspace={() => setSwitchWorkspace(true)}
          onLogOutPress={handleLogout}
        />
      )}
    </Drawer>
  );
};

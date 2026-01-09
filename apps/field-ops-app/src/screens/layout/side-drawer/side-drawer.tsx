import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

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
  getClockInInfo,
  getCheckInInfo,
} from '@zonofi/zono-money-store';

import {
  loadQueue,
  TripInfoTaskType,
  tripModalGroupRef,
  useInstaller,
} from '@zonofi/seller-hub';

import './side-drawer.scss';
import { isEmpty } from 'lodash';
import { FIELD_OPS_DRAWER_ITEMS } from './drawer-items';
import { WorkspaceSwitcher } from './workspace-switcher';
import { DrawerView } from './drawer-view';
import moment from 'moment';
import ClockOutIcon from '../../../assets/svgs/clock-out.svg';
import ClockInIcon from '../../../assets/svgs/clock-In.svg';
import { SideDrawerBase } from '@zonofi/mobile-web-common';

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
  const clockInInfo = useAppSelector(getClockInInfo);
  const checkInInfo = useAppSelector(getCheckInInfo);
  const [getUserPermissionsReq] = useLazyGetUserPermissionsQuery();
  const [regenerateToken] = useRegenerateTokenMutation();
  const [logoutApi] = useLogoutMutation();
  const { canInstall, handleInstall } = useInstaller();

  const [items, setItems] = useState(FIELD_OPS_DRAWER_ITEMS);
  const [switchWorkspace, setSwitchWorkspace] = useState(false);
  const [loadingWorkspaceId, setLoadingWorkspaceId] = useState('');

  const currentPath = location.pathname;

  const filteredWorkspaces = useMemo(() => {
    return workspacesList?.filter((w) => w.id !== currentWorkspace?.id);
  }, [workspacesList, currentWorkspace?.id]);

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

  useEffect(() => {
    const isClockedIn = !!clockInInfo?.tripId;
    setItems((prev) =>
      prev.map((item) => {
        if (item.actionType !== 'CLOCK_TOGGLE') return item;

        return {
          ...item,
          label: isClockedIn ? 'Clock Out' : 'Clock In',
          icon: isClockedIn ? ClockOutIcon : ClockInIcon,
          sublabel: isClockedIn
            ? `Clock in at ${moment
                .tz(clockInInfo?.clockIn, 'Asia/Kolkata')
                .format('hh:mm A')}`
            : '',
        };
      })
    );
  }, [clockInInfo]);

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
      const { queue = [] } = await loadQueue();
      if (queue.length > 0) {
        onClose?.();
        tripModalGroupRef?.current?.openTripInfoModal(
          TripInfoTaskType.NOT_SYNCED
        );
        return;
      }

      try {
        await logoutApi().unwrap();
      } catch (error) {
        console.log('Logout API failed', error);
      } finally {
        setTimeout(() => {
          dispatch(logOut());
          dispatch(updateAppType(APP_TYPE.FIELDS_OPS));
        }, 100);
      }
    } catch (error) {
      console.log('handleLogout failed', error);
    }
  };

  return (
    <SideDrawerBase.Root
      open={open}
      onClose={onClose}
      backgroundColor="#000000ff"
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
          workspacesList={filteredWorkspaces}
          onDrawerItemPress={(route, label, actionType) => {
            if (actionType === 'CLOCK_TOGGLE') {
              if (checkInInfo?.checkInId) {
                tripModalGroupRef?.current?.openTripInfoModal(
                  TripInfoTaskType.NOT_CHECKED_OUT
                );
              } else {
                tripModalGroupRef?.current?.openClockInModal();
              }
              onClose?.();
              return;
            }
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
    </SideDrawerBase.Root>
  );
};

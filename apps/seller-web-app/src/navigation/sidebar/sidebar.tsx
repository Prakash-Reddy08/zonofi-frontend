import React, { useMemo } from 'react';
import './sidebar.scss';
import { SidebarPrimary } from './sidebar-primary';
import { SidebarSecondary } from './sidebar-secondary';
import { ProfileOptionsProps } from './sidebar-primary/profile-options';
import {
  BuyerSidebar,
  SalesTeamSidebar,
  SellerPrimarySidebar,
} from './helpers/seller-primary';
import {
  getIsJTBDTourActive,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useGetSelectedSidebarKey } from './helpers/get-selected-sidebar-key';
import { AdminSidebar } from './admin-sidebar/admin-sidebar';
import { JTBDChecklistDrawer } from './jtbd-checklist-drawer/jtbd-checklist-drawer';

export const Sidebar: React.FC<ProfileOptionsProps> = (props) => {
  const loggedInUserType = useGetLoggedInUserType();

  const sidebarItems = useMemo(() => {
    if (loggedInUserType === 'distributor') return BuyerSidebar;
    if (loggedInUserType === 'sales') return SalesTeamSidebar;
    return SellerPrimarySidebar;
  }, [loggedInUserType]);

  const selectedKey = useGetSelectedSidebarKey(sidebarItems);
  const isJtbdTourActive = useAppSelector(getIsJTBDTourActive);

  if (['super-admin', 'support'].includes(loggedInUserType))
    return <AdminSidebar {...props} />;

  return (
    <div
      className="sidebar-root"
      style={
        isJtbdTourActive
          ? {
              margin: 0,
              borderRadius: 0,
            }
          : {}
      }
    >
      {isJtbdTourActive ? (
        // <ChecklistDrawer />
        <JTBDChecklistDrawer />
      ) : (
        <SidebarPrimary
          {...props}
          sidebarItems={sidebarItems}
          selectedKey={selectedKey}
        />
      )}
      {selectedKey !== 'home' && !isJtbdTourActive && (
        <SidebarSecondary selectedKey={selectedKey} />
      )}
    </div>
  );
};

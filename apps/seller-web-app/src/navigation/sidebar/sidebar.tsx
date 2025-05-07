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
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { useGetSelectedSidebarKey } from './helpers/get-selected-sidebar-key';
import { AdminSidebar } from './admin-sidebar/admin-sidebar';

export const Sidebar: React.FC<ProfileOptionsProps> = (props) => {
  const loggedInUserType = useGetLoggedInUserType();
  const sidebarItems = useMemo(() => {
    if (loggedInUserType === 'distributor') return BuyerSidebar;
    if (loggedInUserType === 'sales') return SalesTeamSidebar;
    return SellerPrimarySidebar;
  }, [loggedInUserType]);

  const selectedKey = useGetSelectedSidebarKey(sidebarItems);

  if (['super-admin', 'support'].includes(loggedInUserType))
    return <AdminSidebar {...props} />;

  return (
    <div className="sidebar-root">
      <SidebarPrimary
        {...props}
        sidebarItems={sidebarItems}
        selectedKey={selectedKey}
      />
      {selectedKey !== 'home' && <SidebarSecondary selectedKey={selectedKey} />}
    </div>
  );
};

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

export const Sidebar: React.FC<ProfileOptionsProps> = (props) => {
  const loggerInUser = useGetLoggedInUserType();
  const sidebarItems = useMemo(() => {
    if (loggerInUser === 'distributor') return BuyerSidebar;
    if (loggerInUser === 'sales') return SalesTeamSidebar;
    return SellerPrimarySidebar;
  }, [loggerInUser]);

  const selectedKey = useGetSelectedSidebarKey(sidebarItems);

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

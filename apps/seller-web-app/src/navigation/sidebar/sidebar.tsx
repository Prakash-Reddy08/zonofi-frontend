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
  getShowChecklistSidebar,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useGetSelectedSidebarKey } from './helpers/get-selected-sidebar-key';
import { AdminSidebar } from './admin-sidebar/admin-sidebar';
import { ChecklistDrawer } from '../navigator/checklist-drawer-sidebar/checklist-drawer';
import { useChecklistDrawer } from '../navigator/helpers/useChecklistDrawer';

export const Sidebar: React.FC<ProfileOptionsProps> = (props) => {
  const loggedInUserType = useGetLoggedInUserType();
  const {
    checklistItem,
    cachedChecklistItemsSidebar,
    stepStates,
    getCompletionPercentage,
    CHECKLIST_NAV_MAP,
  } = useChecklistDrawer();

  const sidebarItems = useMemo(() => {
    if (loggedInUserType === 'distributor') return BuyerSidebar;
    if (loggedInUserType === 'sales') return SalesTeamSidebar;
    return SellerPrimarySidebar;
  }, [loggedInUserType]);

  const selectedKey = useGetSelectedSidebarKey(sidebarItems);
  const shouldChecklistSidebarBeRendered = useAppSelector(
    getShowChecklistSidebar
  );

  if (['super-admin', 'support'].includes(loggedInUserType))
    return <AdminSidebar {...props} />;

  return (
    <div
      className="sidebar-root"
      style={
        shouldChecklistSidebarBeRendered
          ? {
              margin: 0,
              borderRadius: 0,
            }
          : {}
      }
    >
      {shouldChecklistSidebarBeRendered ? (
        <ChecklistDrawer
          checklistItem={checklistItem}
          cachedChecklistItems={cachedChecklistItemsSidebar}
          stepStates={stepStates}
          getCompletionPercentage={getCompletionPercentage}
          CHECKLIST_NAV_MAP={CHECKLIST_NAV_MAP}
        />
      ) : (
        <SidebarPrimary
          {...props}
          sidebarItems={sidebarItems}
          selectedKey={selectedKey}
        />
      )}
      {selectedKey !== 'home' && !shouldChecklistSidebarBeRendered && (
        <SidebarSecondary selectedKey={selectedKey} />
      )}
    </div>
  );
};

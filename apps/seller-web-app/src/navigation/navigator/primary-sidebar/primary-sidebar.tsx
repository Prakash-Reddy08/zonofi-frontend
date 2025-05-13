import React, { Suspense, useEffect, useState } from 'react';
import {
  DtTourSidebarLeftRefs,
  DtTourSidebarRightRefs,
} from '../base-layout/base-layout-new';
import { SideBarLeft } from '../sidebar-left/sidebar-left';
import { SidebarRight } from '../sidebar-right/sidebar-right';
import { StyleSheet } from 'react-native';
import { Environment } from '@zonofi/shared';
import './primary-sidebar.css';
import {
  getShowChecklistSidebar,
  getWorkspace,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';
import { ChecklistDrawer } from '../checklist-drawer-sidebar/checklist-drawer';
import { useChecklistDrawer } from '../helpers/useChecklistDrawer';

interface PrimarySideBarProps {
  leftSidebarTourRefs: DtTourSidebarLeftRefs;
  rightSidebarTourRefs: DtTourSidebarRightRefs;
}

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
  const {
    checklistItem,
    cachedChecklistItemsSidebar,
    stepStates,
    getCompletionPercentage,
    CHECKLIST_NAV_MAP,
  } = useChecklistDrawer();

  const loggedInUserType = useGetLoggedInUserType();
  const workspace = useAppSelector(getWorkspace);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  // const LazySideBarLeft = lazy(() =>
  //   import('../sidebar-left/sidebar-left').then(({ SideBarLeft }) => ({
  //     default: SideBarLeft,
  //   }))
  // );

  // const LazySideBarRight = lazy(() =>
  //   import('../sidebar-right/sidebar-right').then(({ SidebarRight }) => ({
  //     default: SidebarRight,
  //   }))
  // );

  const shouldChecklistSidebarBeRendered = useAppSelector(
    getShowChecklistSidebar
  );

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div
        style={
          shouldChecklistSidebarBeRendered
            ? {
                margin: 0,
                border: 'none',
                borderRadius: 0,
              }
            : {
                marginLeft: 10,
                marginTop: 7,
                marginBottom: 7,
                border: '1px solid #dfe0e0',
                borderRadius: 6,
                display: 'flex',
                flexDirection: 'row',
              }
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
          <SideBarLeft tourRefs={leftSidebarTourRefs} />
        )}
        {!['support', 'super-admin'].includes(loggedInUserType) &&
          !shouldChecklistSidebarBeRendered && (
            <SidebarRight tourRefs={rightSidebarTourRefs} />
          )}
      </div>
    </Suspense>
  );
};

const styles = StyleSheet.create({
  root: {
    marginTop: 7,
    marginBottom: 7,
    marginLeft: 10,
    // boxShadow: 'rgba(0 0 0 / 0.1) -20px 0px 20px 20px',
    border: '1px solid #dfe0e0',
    borderRadius: 6,
    display: 'flex',
    flexDirection: 'row',
  },
});

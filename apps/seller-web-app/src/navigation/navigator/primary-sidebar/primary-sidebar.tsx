import React, { Suspense, useState } from 'react';
import {
  DtTourSidebarLeftRefs,
  DtTourSidebarRightRefs,
} from '../base-layout/base-layout-new';
import { SideBarLeft } from '../sidebar-left/sidebar-left';
import { SidebarRight } from '../sidebar-right/sidebar-right';
import { StyleSheet } from 'react-native';
import { Environment } from '@zonofi/shared';
import './primary-sidebar.css';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';
import { ChecklistDrawer } from '../checklist-drawer-sidebar/checklist-drawer';

interface PrimarySideBarProps {
  leftSidebarTourRefs: DtTourSidebarLeftRefs;
  rightSidebarTourRefs: DtTourSidebarRightRefs;
}

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
  const loggedInUserType = useGetLoggedInUserType();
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
  const [showChecklistSidebar, setShowChecklistSidebar] =
    useState<boolean>(true);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div style={styles.root}>
        <SideBarLeft tourRefs={leftSidebarTourRefs} />
        {!['support', 'super-admin'].includes(loggedInUserType) && (
          <SidebarRight tourRefs={rightSidebarTourRefs} />
        )}
      </div>
      {showChecklistSidebar && (
        <ChecklistDrawer onClose={setShowChecklistSidebar} />
      )}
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

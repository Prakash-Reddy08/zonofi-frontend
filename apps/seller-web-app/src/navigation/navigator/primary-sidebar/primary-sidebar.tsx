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
import { CSSTransition, SwitchTransition } from 'react-transition-group';

interface PrimarySideBarProps {
  leftSidebarTourRefs: DtTourSidebarLeftRefs;
  rightSidebarTourRefs: DtTourSidebarRightRefs;
}

// Add transition styles
const transitionStyles = `
.fade-enter {
  opacity: 0;
  transform: translateX(-20px);
}
.fade-enter-active {
  opacity: 1;
  transform: translateX(0);
  transition: opacity 300ms, transform 300ms;
}
.fade-exit {
  opacity: 1;
  transform: translateX(0);
}
.fade-exit-active {
  opacity: 0;
  transform: translateX(-20px);
  transition: opacity 300ms, transform 300ms;
}
`;

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
  const loggedInUserType = useGetLoggedInUserType();
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const [showChecklistSidebar, setShowChecklistSidebar] =
    useState<boolean>(true);

  console.log('Logged in user type : ', loggedInUserType);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <style>{transitionStyles}</style>
      <div
        style={{
          ...styles.root,
          marginTop: showChecklistSidebar ? 0 : 7,
          marginBottom: showChecklistSidebar ? 0 : 7,
          marginLeft: showChecklistSidebar ? 0 : 10,
          ...(showChecklistSidebar && {
            borderTop: 'none',
            borderLeft: 'none',
          }),
        }}
      >
        <SwitchTransition mode="out-in">
          <CSSTransition
            key={showChecklistSidebar ? 'checklist' : 'sidebars'}
            timeout={300}
            classNames="fade"
          >
            {showChecklistSidebar ? (
              <div style={{ width: '100%', height: '100%' }}>
                <ChecklistDrawer onClose={setShowChecklistSidebar} />
              </div>
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex' }}>
                <SideBarLeft tourRefs={leftSidebarTourRefs} />
                <SidebarRight tourRefs={rightSidebarTourRefs} />
              </div>
            )}
          </CSSTransition>
        </SwitchTransition>
      </div>
    </Suspense>
  );
};

const styles = StyleSheet.create({
  root: {
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 10,
    border: '1px solid #dfe0e0',
    borderRadius: 6,
    display: 'flex',
    flexDirection: 'row',
    position: 'relative', // Added for proper transitions
    overflow: 'hidden', // Added to prevent content overflow during transition
  },
});

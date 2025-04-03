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

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
  const loggedInUserType = useGetLoggedInUserType();
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const [showChecklistSidebar, setShowChecklistSidebar] =
    useState<boolean>(true);

  console.log('Logged in user type : ', loggedInUserType);

  // Updated transition styles to handle padding changes
  const transitionStyles = `
.fade-enter {
  opacity: 0;
  transform: translateX(-20px);
  margin: 0;
}
.fade-enter-active {
  opacity: 1;
  transform: translateX(0);
  transition: opacity 300ms, transform 300ms, margin 300ms;
}
.fade-exit {
  opacity: 1;
  transform: translateX(0);
}
.fade-exit-active {
  opacity: 0;
  transform: translateX(-20px);
  margin: 0;
  transition: opacity 300ms, transform 300ms, margin 300ms;
}

/* Specific styles for the sidebars view */
.sidebars-container {
  display: flex;
  width: 100%;
  height: 100%;
}

/* Specific styles for the checklist view */
.checklist-container {
  margin: 0;
  width: 100%;
  height: 100%;
}
`;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <style>{transitionStyles}</style>
      <div
        style={{
          ...styles.root,
          position: 'relative',
          overflow: 'hidden',
          marginTop: 7,
          marginLeft: 10,
          marginBottom: 7,
          ...(showChecklistSidebar && {
            border: 'none',
            borderRadius: 0,
            marginTop: 0,
            marginLeft: 0,
            marginBottom: 0,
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
              <ChecklistDrawer onClose={setShowChecklistSidebar} />
            ) : (
              <div className="sidebars-container">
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
    border: '1px solid #dfe0e0',
    borderRadius: 6,
    display: 'flex',
    flexDirection: 'row',
  },
});

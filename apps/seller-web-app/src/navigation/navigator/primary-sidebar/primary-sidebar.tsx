import React, { Suspense, lazy } from 'react';
import {
  DtTourSidebarLeftRefs,
  DtTourSidebarRightRefs,
} from '../base-layout/base-layout-new';

interface PrimarySideBarProps {
  leftSidebarTourRefs: DtTourSidebarLeftRefs;
  rightSidebarTourRefs: DtTourSidebarRightRefs;
}

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
  const LazySideBarLeft = lazy(() =>
    import('../sidebar-left/sidebar-left').then(({ SideBarLeft }) => ({
      default: SideBarLeft,
    }))
  );

  const LazySideBarRight = lazy(() =>
    import('../sidebar-right/sidebar-right').then(({ SidebarRight }) => ({
      default: SidebarRight,
    }))
  );
  return (

    <Suspense fallback={<div>Loading...</div>}>
      <LazySideBarLeft tourRefs={leftSidebarTourRefs} />
      <LazySideBarRight tourRefs={rightSidebarTourRefs} />
    </Suspense>


  );
};

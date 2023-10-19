import React, { Suspense, lazy, useRef, useState } from 'react';
import {
  DtTourSidebarLeftRefs,
  DtTourSidebarRightRefs,
} from '../base-layout/base-layout-new';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { SideBarLeft } from '../sidebar-left/sidebar-left';
import { SidebarRight } from '../sidebar-right/sidebar-right';
import _ from 'lodash';
import './index.css';

interface PrimarySideBarProps {
  leftSidebarTourRefs: DtTourSidebarLeftRefs;
  rightSidebarTourRefs: DtTourSidebarRightRefs;
}

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
  const loggedInUserType = useGetLoggedInUserType();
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
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SideBarLeft tourRefs={leftSidebarTourRefs} />
      {loggedInUserType !== 'support' && (
        <SidebarRight tourRefs={rightSidebarTourRefs} />
      )}
    </Suspense>
  );
};

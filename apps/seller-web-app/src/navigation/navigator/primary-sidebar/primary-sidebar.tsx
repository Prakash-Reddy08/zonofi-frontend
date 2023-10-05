import React, { MutableRefObject } from 'react';
import SideBarLeft from '../sidebar-left/sidebar-left';
import SidebarRight from '../sidebar-right/sidebar-right';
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
  return (
    <>
      <SideBarLeft tourRefs={leftSidebarTourRefs} />
      <SidebarRight tourRefs={rightSidebarTourRefs} />
    </>
  );
};

import React from 'react';
import SideBarLeft from '../sidebar-left/sidebar-left';
import SidebarRight from '../sidebar-right/sidebar-right';

type Props = {};

export const PrimarySideBar = (props: Props) => {
  return (
    <>
      <SideBarLeft />
      <SidebarRight />
    </>
  );
};

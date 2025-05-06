import React from 'react';
import './sidebar.scss';
import { SidebarPrimary } from './sidebar-primary';
import { SidebarSecondary } from './sidebar-secondary';
import { ProfileOptionsProps } from './sidebar-primary/profile-options';

export const Sidebar: React.FC<ProfileOptionsProps> = (props) => {
  return (
    <div className="sidebar-root">
      <SidebarPrimary {...props} />
      <SidebarSecondary />
    </div>
  );
};

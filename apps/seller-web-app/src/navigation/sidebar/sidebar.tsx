import React from 'react';
import './sidebar.scss';
import { SidebarPrimary } from './sidebar-primary';
import { SidebarSecondary } from './sidebar-secondary';

export const Sidebar: React.FC = () => {
  return (
    <div className="sidebar-root">
      <SidebarPrimary />
      <SidebarSecondary />
    </div>
  );
};

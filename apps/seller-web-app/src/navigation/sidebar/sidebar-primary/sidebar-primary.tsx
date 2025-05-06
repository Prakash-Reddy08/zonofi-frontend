import React from 'react';
import { WorkspaceSelection } from '../workspace-selection';
import { PrimarySidebarList } from './primary-sidebar-list';

export const SidebarPrimary: React.FC = () => {
  return (
    <div className="sidebar-primary">
      <WorkspaceSelection />
      <PrimarySidebarList />
    </div>
  );
};

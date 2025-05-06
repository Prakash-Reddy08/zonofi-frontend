import React from 'react';
import { WorkspaceSelection } from '../workspace-selection';
import { PrimarySidebarList } from './primary-sidebar-list';
import { ProfileOptionsProps } from './profile-options';

export const SidebarPrimary: React.FC<ProfileOptionsProps> = (props) => {
  return (
    <div className="sidebar-primary">
      <WorkspaceSelection />
      <PrimarySidebarList {...props} />
    </div>
  );
};

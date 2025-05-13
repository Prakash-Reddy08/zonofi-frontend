import React from 'react';
import { WorkspaceSelection } from '../workspace-selection';
import {
  PrimarySidebarList,
  PrimarySidebarListProps,
} from './primary-sidebar-list';

export const SidebarPrimary: React.FC<PrimarySidebarListProps> = (props) => {
  return (
    <div className="sidebar-primary">
      <WorkspaceSelection />
      <PrimarySidebarList {...props} />
    </div>
  );
};

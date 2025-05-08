import React, { useState } from 'react';
import { WorkspaceAvatar } from './workspace-avatar';
import {
  getWorkspace,
  getWorkspaces,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { WorkspaceItem } from './workspace-item';
import { PopoverItem } from '../popover-item';

export const WorkspaceSelection: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const workspace = useAppSelector(getWorkspace);
  const workspaces = useAppSelector(getWorkspaces);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="workspace-container">
      <PopoverItem
        anchorEl={anchorEl}
        handleOpen={handleOpen}
        handleClose={handleClose}
        trigger={<WorkspaceAvatar {...workspace} shadow={true} />}
      >
        <div className="workspace-list">
          {workspaces.map((w, i) => (
            <WorkspaceItem key={i} workspace={w} onClick={handleClose} />
          ))}
        </div>
      </PopoverItem>
    </div>
  );
};

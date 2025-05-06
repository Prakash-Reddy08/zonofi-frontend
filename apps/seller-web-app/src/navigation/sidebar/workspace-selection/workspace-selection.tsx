import React, { useState } from 'react';
import Popover from '@mui/material/Popover';
import { WorkspaceAvatar } from './workspace-avatar';
import {
  getWorkspace,
  getWorkspaces,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { WorkspaceItem } from './workspace-item';

export const WorkspaceSelection: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const workspace = useAppSelector(getWorkspace);
  const workspaces = useAppSelector(getWorkspaces);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <div className="workspace-container">
      <div onClick={handleClick}>
        <WorkspaceAvatar {...workspace} />
      </div>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'center', horizontal: 'right' }}
        transformOrigin={{ vertical: 'center', horizontal: 'left' }}
        disableRestoreFocus
      >
        <div className="workspace-list">
          {workspaces.map((w, i) => (
            <WorkspaceItem key={i} workspace={w} onClick={handleClose} />
          ))}
        </div>
      </Popover>
    </div>
  );
};

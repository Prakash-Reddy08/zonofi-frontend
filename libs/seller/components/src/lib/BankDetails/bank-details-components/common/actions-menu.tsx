import { Menu, MenuItem } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface ActionsMenuProps {
  onEditClick: () => void;
  onDeleteClick: () => void;
}
export const ActionsMenu: React.FC<ActionsMenuProps> = ({
  onEditClick,
  onDeleteClick,
}) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <div>
      <img src={SHARED_SVGS.KebabMenu} alt="" onClick={handleClick} />
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem
          onClick={() => {
            onEditClick();
            handleClose();
          }}
        >
          <span>Edit Details</span>
        </MenuItem>
        <MenuItem
          onClick={() => {
            onDeleteClick();
            handleClose();
          }}
        >
          <span style={{ color: '#DD360C' }}>Delete</span>
        </MenuItem>
      </Menu>
    </div>
  );
};

import { Menu, MenuItem } from '@mui/material';
import { borderRadius } from '@mui/system';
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
      <div
        style={{
          ...styles.kebab,
          ...(open ? styles.hovered : {}),
          cursor: 'pointer',
        }}
      >
        <img
          src={open ? SHARED_SVGS.kebabMenuBlueIcon : SHARED_SVGS.KebabMenu}
          alt=""
          onClick={handleClick}
        />
      </div>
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
          <span className="primary-font-regular">Edit Details</span>
        </MenuItem>
        <MenuItem
          onClick={() => {
            onDeleteClick();
            handleClose();
          }}
        >
          <span className="primary-font-regular" style={{ color: '#DD360C' }}>
            Delete
          </span>
        </MenuItem>
      </Menu>
    </div>
  );
};

const styles = {
  kebab: {
    width: '28px',
    height: '28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '2px',
  },
  hovered: {
    backgroundColor: '#EBF6FD',
  },
};

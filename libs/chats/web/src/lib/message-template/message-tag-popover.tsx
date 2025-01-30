import React, { useState } from 'react';
import { Popover as MuiPopover } from '@mui/material';
import './message-tag-popover.scss';

interface PopoverProps {
  trigger: React.ReactNode;
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export const MessageTagPopover: React.FC<PopoverProps> = ({ 
  trigger, 
  content,
  position = 'bottom'
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  const getPlacement = () => {
    switch (position) {
      case 'top':
        return 'top';
      case 'bottom':
        return 'bottom';
      case 'left':
        return 'left';
      case 'right':
        return 'right';
      default:
        return 'bottom';
    }
  };

  return (
    <div className="popover-container">
      <div onClick={handleClick} className="popover-trigger">
        {trigger}
      </div>
      <MuiPopover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: getPlacement() === 'bottom' ? 'bottom' : getPlacement() === 'top' ? 'top' : 'center',
          horizontal: getPlacement() === 'right' ? 'right' : getPlacement() === 'left' ? 'left' : 'center',
        }}
        transformOrigin={{
          vertical: getPlacement() === 'bottom' ? 'top' : getPlacement() === 'top' ? 'bottom' : 'center',
          horizontal: getPlacement() === 'right' ? 'left' : getPlacement() === 'left' ? 'right' : 'center',
        }}
        PaperProps={{
          sx: {
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden'
          }
        }}
      >
        {content}
      </MuiPopover>
    </div>
  );
};
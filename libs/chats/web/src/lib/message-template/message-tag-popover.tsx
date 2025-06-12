import React, { useState } from 'react';
import { Popover as MuiPopover } from '@mui/material';
import './message-tag-popover.scss';
import { SHARED_SVGS } from '@zonofi/shared';

interface PopoverProps {
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export const MessageTagPopover: React.FC<PopoverProps> = ({
  content,
  position = 'bottom',
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const Trigger: React.FC = () => {
    return (
      <div
        style={{
          borderRadius: 4,
          backgroundColor: anchorEl ? '#2B8EC5' : 'transparent',
          padding: 4,
          display: 'flex',
          alignItems: 'center',
          marginLeft: 4,
          cursor: 'pointer',
          // display: 'none'
        }}
      >
        <img
          src={
            anchorEl
              ? SHARED_SVGS.EditPencilIconWhite
              : SHARED_SVGS.EditPencilIcon
          }
          style={{ width: 10, height: 10 }}
        />
      </div>
    );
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
        <Trigger />
      </div>
      <MuiPopover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical:
            getPlacement() === 'bottom'
              ? 'bottom'
              : getPlacement() === 'top'
              ? 'top'
              : 'center',
          horizontal:
            getPlacement() === 'right'
              ? 'right'
              : getPlacement() === 'left'
              ? 'left'
              : 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        PaperProps={{
          sx: {
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
          },
        }}
      >
        {content}
      </MuiPopover>
    </div>
  );
};

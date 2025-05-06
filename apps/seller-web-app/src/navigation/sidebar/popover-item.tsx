import { Popover } from '@mui/material';
import React, { PropsWithChildren } from 'react';

type PopoverItemProps = PropsWithChildren<{
  anchorEl: HTMLElement;
  trigger: JSX.Element;
  handleClose: () => void;
  handleOpen: (event: React.MouseEvent<HTMLElement>) => void;
}>;

export const PopoverItem: React.FC<PopoverItemProps> = ({
  trigger,
  children,
  anchorEl,
  handleClose,
  handleOpen,
}) => {
  const open = Boolean(anchorEl);

  return (
    <React.Fragment>
      <div onClick={handleOpen} style={{ cursor: 'pointer' }}>
        {trigger}
      </div>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'center', horizontal: 'right' }}
        transformOrigin={{ vertical: 'center', horizontal: 'left' }}
        disableRestoreFocus
      >
        {children}
      </Popover>
    </React.Fragment>
  );
};

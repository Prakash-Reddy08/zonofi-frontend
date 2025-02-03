import { Drawer } from '@mui/material';
import React from 'react';

interface DrawerWrapperProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode | React.ReactNode[];
  variant?: 'default' | 'small';
  width?: string;
  haveSecondaryDrawer?: boolean;
}

export const DrawerWrapper: React.FC<DrawerWrapperProps> = ({
  onClose,
  open,
  children,
  variant = 'default',
  width = '68%',
  haveSecondaryDrawer = false,
}) => {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: variant === 'default' ? width : '30%',
          overflowX: 'hidden',
          zIndex: 999999,
          ...(haveSecondaryDrawer && {
            background: 'transparent',
            boxShadow: 'none',
          }),
        },
      }}
      id="chat-drawer-root"
      disableEscapeKeyDown
    >
      {children}
    </Drawer>
  );
};

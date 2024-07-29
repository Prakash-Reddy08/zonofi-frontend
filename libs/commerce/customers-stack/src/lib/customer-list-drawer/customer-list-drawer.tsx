import { Drawer, IconButton } from '@mui/material';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

interface CustomerListDrawerProps {
  open: boolean;
  onClose?: () => any;
  headingText: string;
}

export const CustomerListDrawer: React.FC<CustomerListDrawerProps> = ({
  open,
  onClose,
  headingText,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '35%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div
        style={{
          backgroundColor: theme.drawer.header,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: 20,
        }}
      >
        <span
          style={{
            color: theme.text.primary,
            fontSize: 20,
            ...theme.fontConfig.semiBold,
          }}
        >
          {headingText}
        </span>
        <IconButton aria-label="close">
          <img
            src={SHARED_SVGS.Default}
            onClick={onClose}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        </IconButton>
      </div>
    </Drawer>
  );
};

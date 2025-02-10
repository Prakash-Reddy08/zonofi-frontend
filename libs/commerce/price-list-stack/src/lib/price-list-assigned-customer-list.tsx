import { Drawer, IconButton } from '@mui/material';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

interface PriceListAssignedCustomerListProps {
  open: boolean;
  onClose?: () => any;
  headingText: string;
  customerList: {
    customerId: string;
    customerName: string;
  }[];
}

export const PriceListAssignedCustomerList: React.FC<
  PriceListAssignedCustomerListProps
> = ({ open, onClose, headingText, customerList }) => {
  const { theme } = useContext(ThemeContext);
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '30%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: 20,
          backgroundColor: theme.drawer.header,
        }}
      >
        <span
          style={{
            fontSize: 20,
          }}
          className="font-primary-semibold"
        >
          {headingText}
        </span>
        <div style={{ display: 'flex', gap: 14 }}>
          <IconButton aria-label="close">
            <img
              src={SHARED_SVGS.Default}
              onClick={onClose}
              style={{ cursor: 'pointer' }}
              alt=""
            />
          </IconButton>
        </div>
      </div>
      <div
        className=""
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {customerList?.map((i) => {
          return (
            <div>
              <span className="font-primary-semibold">{i?.customerName}</span>
              <span className="font-primary-regular">{i?.customerId}</span>
            </div>
          );
        })}
      </div>
    </Drawer>
  );
};

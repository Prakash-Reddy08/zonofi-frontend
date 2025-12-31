import { Drawer } from '@mui/material';
import { ChevronLeft } from 'lucide-react';
import React from 'react';
import './customer-contact-drawer.scss';
interface CustomerContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CustomerContactDrawer: React.FC<CustomerContactDrawerProps> = ({
  open,
  onClose,
}) => {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '35%', overflowX: 'hidden', zIndex: 99999999 },
      }}
    >
      <div className="customer-contact-drawer">
        <div className="customer-contact-drawer-header">
          <div className="customer-contact-drawer-header-left">
            <ChevronLeft size={24} />
            <div className="customer-contact-drawer-header-container">
              <span className="customer-contact-drawer-header-container-title">
                Add as Customer Contact
              </span>
              <span className="customer-contact-drawer-header-container-nav">
                Contacts /Add new Customer /Customer list
              </span>
            </div>
          </div>
          <span>Close Icon</span>
        </div>
      </div>
    </Drawer>
  );
};

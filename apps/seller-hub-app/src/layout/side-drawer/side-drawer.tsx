import React from 'react';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CloseIcon from '@mui/icons-material/Close';
import { ReactComponent as PhoneIcon } from '@zonofi/svg-icons/phone-icon.svg';
import { ReactComponent as EmailIcon } from '@zonofi/svg-icons/envelope.svg';
import './side-drawer.scss';
import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';
import { SELLER_WEBAPP_ROUTES } from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';

export const SideDrawer: React.FC<{ open?: boolean; onClose?: () => void }> = ({
  open = false,
  onClose,
}) => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 340,
          bgcolor: '#1A2B44',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '16px',
          height: '100vh',
          boxSizing: 'border-box',
        },
      }}
    >
      <div className="side-drawer-root">
        <div className="side-drawer-header">
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
          <span className="font-semibold">{workspace?.spaceName}</span>
        </div>
        <div className="side-drawer-divider" />
        <div className="side-drawer-list">
          {navItems.map(({ icon, label, route }) => (
            <div
              key={label}
              className="side-drawer-list-item font-semibold"
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = 'transparent')
              }
              onClick={() => {
                navigate(route);
                onClose?.();
              }}
            >
              <div>{icon}</div>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="side-drawer-footer font-regular">
        <div className="side-drawer-divider" />
        <div className="side-drawer-contact-label">Contact Us</div>
        <div className="contact-row">
          <PhoneIcon height={16} width={16} />
          <a href="tel:+917893051518" className="side-drawer-contact-link">
            +91 - 7893051518
          </a>
          |
          <EmailIcon height={16} width={16} />
          <a
            href="mailto:support@zotok.ai"
            className="side-drawer-contact-link"
          >
            support@zotok.ai
          </a>
        </div>
        <div className="side-drawer-powered">
          Powered by <span>ZoTok</span>
        </div>
      </div>
    </Drawer>
  );
};
const navItems = [
  {
    label: 'Active Customers',
    icon: <PeopleIcon />,
    route: SELLER_WEBAPP_ROUTES.CUSTOMERS_LIST,
  },
  {
    label: 'Orders to Accept',
    icon: <AssignmentIcon />,
    route: SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST,
  },
  {
    label: 'Active Carts',
    icon: <ShoppingCartIcon />,
    route: SELLER_WEBAPP_ROUTES.DRAFT_ORDERS_LIST,
  },
];

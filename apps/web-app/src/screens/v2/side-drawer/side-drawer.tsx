import Drawer from '@mui/material/Drawer';
import { useLazyWorkspaceDeleteQuery } from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/zono-money-design-system';
import {
  AvatarSizeVariants,
  ZoAvatar,
} from '@zonofi/zo-components/avatar/zo-avatar';
import {
  dispatch,
  getCustomerInvite,
  getIsSideDrawerOpen,
  updateIsSideDrawerOpen,
  useAppSelector,
} from '@zonofi/zono-money-store';
import React from 'react';
import './side-drawer.scss';
import { useSideDrawer } from './use-side-drawer';
export const SideDrawer = () => {
  const isOpen = useAppSelector(getIsSideDrawerOpen);
  const onClose = () => {
    dispatch(updateIsSideDrawerOpen(false));
  };
  const inviteData = useAppSelector(getCustomerInvite);
  const { sideDrawerItems } = useSideDrawer();
  return (
    <Drawer
      anchor="left"
      open={isOpen}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: '80vw',
          bgcolor: '#fff',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '20px 16px',
          height: '100dvh',
          boxSizing: 'border-box',
          gap: '16px',
        },
      }}
    >
      <div className="zm-side-bar-header">
        <div className="zm-side-bar-header-seller-logo-container">
          {inviteData?.seller?.profileImg ? (
            <img
              src={inviteData?.seller?.profileImg}
              className="invoice-header-seller-logo-container-img"
            />
          ) : (
            <ZoAvatar
              title={inviteData?.seller?.name}
              variant={AvatarSizeVariants.LARGE}
              shape="square"
            />
          )}
        </div>
        <div className="zm-side-bar-header-customer-details">
          <div className="zm-side-bar-header-customer-details-name font-primary-semibold">
            {inviteData?.seller?.name}
          </div>
        </div>
        <img src={SVGS.CloseIconBlack} onClick={onClose} />
      </div>
      <div className="zm-side-bar-divider"></div>
      <div className="zm-side-bar-content">
        {sideDrawerItems.map((item) => (
          <div
            key={item.label}
            className="zm-side-bar-content-item"
            onClick={item.onClick}
          >
            <img src={item.icon} />
            <div className="zm-side-bar-content-item-label font-primary-semibold">
              {item.label}
            </div>
          </div>
        ))}
      </div>
      <div className="zm-side-bar-divider"></div>
      <div className="zm-side-bar-footer">
        <div className="zm-side-bar-footer-contact-us">Contact Us</div>
        <div className="zm-side-bar-footer-contact-details">
          <img src={SVGS.PhoneOutlineBlack} /> +91 - 7893301518 <span>|</span>{' '}
          <img src={SVGS.EnvelopOutlineBlack} /> support@zotok.ai
        </div>
        <div className="zm-side-bar-footer-website">Powered by ZoTok</div>
      </div>
    </Drawer>
  );
};

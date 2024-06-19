import React, { useContext, useState } from 'react';
import { Drawer } from '@mui/material';
import { isOpenDrawerProps } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './scheme-add-drawer.scss';

interface SchemeAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
}

export const SchemeAddDrawer: React.FC<SchemeAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
}) => {
  const { theme } = useContext(ThemeContext);
  const [isHovered, setIsHovered] = useState(false);

  const onCloseDrawer = () => {
    setIsOpenDrawer(false);
  };

  const renderProgress = () => {
    return (
      <div
        className="scheme-progress"
        style={{
          fontSize: 16,
          ...theme.fontConfig.semiBold,
        }}
      >
        <div className={`scheme-progress-step scheme-progress-active`}>1</div>
        <span>Details</span>
        <div className="scheme-progress-step-divider" />
        <div>2</div>
        <span>Slabs</span>
      </div>
    );
  };

  return (
    <div>
      <Drawer
        open={isOpenDrawer?.open}
        onClose={onCloseDrawer}
        anchor="right"
        PaperProps={{
          sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
        }}
      >
        <div
          className="scheme-add-drawer-header"
          style={{
            backgroundColor: theme.drawer.header,
          }}
        >
          <span
            style={{
              fontSize: 20,
              ...theme.fontConfig.semiBold,
            }}
          >
            Add Scheme
          </span>
          {renderProgress()}
          {isHovered ? (
            <img
              src={SHARED_SVGS.HoverActive}
              onMouseLeave={() => setIsHovered(false)}
              onClick={() => onCloseDrawer()}
              style={{ cursor: 'pointer' }}
              alt=""
            />
          ) : (
            <img
              src={SHARED_SVGS.Default}
              onMouseEnter={() => setIsHovered(true)}
              onClick={() => onCloseDrawer()}
              style={{ cursor: 'pointer' }}
              alt=""
            />
          )}
        </div>
      </Drawer>
    </div>
  );
};

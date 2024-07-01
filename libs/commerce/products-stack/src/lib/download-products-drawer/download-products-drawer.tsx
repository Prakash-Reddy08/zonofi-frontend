import { Drawer } from '@mui/material';
import {
  LoadingSpinner,
  SHARED_SVGS,
  TabNavigator,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';

interface DownloadProductsDrawerProps {
  isOpen: boolean;
  onClose: () => any;
}

export const DownloadProductsDrawer: React.FC<DownloadProductsDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const { theme } = useContext(ThemeContext);
  const [isHovered, setIsHovered] = useState(false);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };
  return (
    <Drawer
      open={isOpen}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '30%', overflowX: 'hidden', zIndex: 999999 },
      }}
      style={{
        backdropFilter: 'blur(8px)',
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
          Download Products
        </span>
        {isHovered ? (
          <img
            src={SHARED_SVGS.HoverActive}
            onMouseLeave={handlePressOut}
            onClick={onClose}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        ) : (
          <img
            src={SHARED_SVGS.Default}
            onMouseEnter={handlePressIn}
            onClick={onClose}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        )}
      </div>
      {false ? (
        <LoadingSpinner customStyle={{ flex: 1 }} size={'large'} />
      ) : false ? (
        <span
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            ...theme.fontConfig.regular,
          }}
        >
          Something went wrong!
        </span>
      ) : (
        // <TabNavigator TabList={tabs} hideTabHeader={tabs?.length === 1} />
        <></>
      )}
    </Drawer>
  );
};

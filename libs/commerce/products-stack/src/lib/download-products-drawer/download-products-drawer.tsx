import { Drawer } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyDownloadedProductsHistoryQuery,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  DrawerTab,
  LoadingSpinner,
  SHARED_SVGS,
  TabBarItem,
  TabNavigator,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';

interface DownloadProductsDrawerProps {
  isOpen: boolean;
  onClose: () => any;
}

export const DownloadProductsDrawer: React.FC<DownloadProductsDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const { theme } = useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);

  const [isHovered, setIsHovered] = useState(false);

  const [listDownloadedHistory, listDownloadedHistoryResponse] =
    useLazyDownloadedProductsHistoryQuery();

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  const tabs: TabBarItem[] = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="In-progress"
          icon={
            focus ? (
              <CustomSvg svg={SVGS.DownloadInprogress} colors={{}} />
            ) : (
              <CustomSvg svg={SVGS.DownloadInprogress} colors={{}} />
            )
          }
        />
      ),
      tabView: <></>,
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="History"
          icon={
            focus ? (
              <CustomSvg svg={SVGS.TimeLine} colors={{}} />
            ) : (
              <CustomSvg svg={SVGS.TimeLine} colors={{}} />
            )
          }
        />
      ),
      tabView: <></>,
    },
  ];

  useEffect(() => {
    listDownloadedHistory({
      workspaceId,
    });
  }, [isOpen]);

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
      {listDownloadedHistoryResponse?.isFetching ? (
        <LoadingSpinner customStyle={{ flex: 1 }} size={'large'} />
      ) : listDownloadedHistoryResponse?.isError ? (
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
        <TabNavigator TabList={tabs} hideTabHeader={tabs?.length === 1} />
      )}
    </Drawer>
  );
};

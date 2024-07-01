import { Drawer } from '@mui/material';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { HistoryTab } from './tabs/history-tab';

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

  // const tabs: TabBarItem[] = [
  //   {
  //     tabOption: (focus: boolean) => (
  //       <DrawerTab
  //         focused={focus}
  //         text="History"
  //         icon={
  //           focus ? (
  //             <CustomSvg
  //               svg={SVGS.TimeLine}
  //               colors={{ fill: '#34a7e8', stroke: '#34a7e8' }}
  //               width={26}
  //               height={26}
  //             />
  //           ) : (
  //             <CustomSvg
  //               svg={SVGS.TimeLine}
  //               colors={{}}
  //               width={26}
  //               height={26}
  //             />
  //           )
  //         }
  //       />
  //     ),
  //     tabView: <HistoryTab />,
  //   },
  //   {
  //     tabOption: (focus: boolean) => (
  //       <DrawerTab
  //         focused={focus}
  //         text="In-progress"
  //         icon={
  //           focus ? (
  //             <CustomSvg
  //               svg={SVGS.DownloadInprogress}
  //               colors={{ fill: '#34a7e8', stroke: '#34a7e8' }}
  //               width={28}
  //               height={28}
  //             />
  //           ) : (
  //             <CustomSvg
  //               svg={SVGS.DownloadInprogress}
  //               colors={{}}
  //               width={28}
  //               height={28}
  //             />
  //           )
  //         }
  //       />
  //     ),
  //     tabView: <></>,
  //   },
  // ];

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
      {/* <TabNavigator TabList={tabs} hideTabHeader={tabs?.length === 1} /> */}
      <HistoryTab />
    </Drawer>
  );
};

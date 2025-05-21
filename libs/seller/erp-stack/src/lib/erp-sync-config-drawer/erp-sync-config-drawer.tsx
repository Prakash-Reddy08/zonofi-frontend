import { Button, Drawer, Tab, Tabs } from '@mui/material';
import { CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useErpSyncConfigDrawer } from './hooks/use-erp-sync-config-drawer';
import { Configure } from './views/configure';
import { Mapping } from './views/mapping';
import { Download } from './views/download';
import './erp-sync-config-drawer.scss';
import { MasterEnum } from '../integration-detail/integration-detail';

interface ErpSyncConfigDrawerProps {
  open: boolean;
  onCloseDrawer: () => any;
  selectedMaster?: MasterEnum;
}

export const ErpSyncConfigDrawer: React.FC<ErpSyncConfigDrawerProps> = ({
  open,
  onCloseDrawer,
  selectedMaster,
}) => {
  const { theme } = useContext(ThemeContext);

  const { selectedTab, setSelectedTab, tabContent } = useErpSyncConfigDrawer();

  const renderTab = (
    {
      label,
      Icon,
      value,
    }: {
      label: string;
      Icon: any;
      value: string;
    },
    index: number
  ) => {
    return (
      <Tab
        key={index}
        style={{
          ...theme.fontConfig.semiBold,
        }}
        value={value}
        label={
          <div className="erp-sync-config-tab">
            <CustomSvg
              svg={Icon}
              colors={{ fill: selectedTab === value ? '#33A7E8' : 'initial' }}
            />
            <span
              className=""
              style={{ color: selectedTab === value ? '#33A7E8' : 'initial' }}
            >
              {label}
            </span>
          </div>
        }
      />
    );
  };

  const renderSelectedContent = () => {
    switch (selectedTab) {
      case 'configure':
        return <Configure />;
      case 'configSetting':
        return <Configure />;
      case 'columnMapping':
        return (
          <Mapping
            onMappingComplete={onCloseDrawer}
            defaultSelectedMaster={selectedMaster}
          />
        );
      case 'download':
        return <Download />;
      default:
        return null;
    }
  };

  return (
    <Drawer
      open={open}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '75%', overflowX: 'hidden', zIndex: 999999 },
      }}
      style={{
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="erp-sync-config-header">
        <span className="erp-sync-config-title primary-font-semibold">
          Master Data Sync Settings
        </span>
        <Button className="erp-sync-config-close">
          <img src={SHARED_SVGS.CloseIconOutline} onClick={onCloseDrawer} />
        </Button>
      </div>
      <div className="erp-sync-config-body">
        <div className="erp-sync-config-tabs">
          <Tabs
            value={selectedTab}
            onChange={(e, newVal) => {
              setSelectedTab(newVal);
            }}
            sx={{
              '& .MuiTabs-flexContainer': {
                justifyContent: 'space-between',
              },
            }}
            TabIndicatorProps={{
              style: {
                backgroundColor: '#33A7E8',
                color: '#33A7E8',
                fontSize: 14,
              },
              sx: {
                backgroundColor: '#33A7E8',
                color: '#33A7E8',
                fontSize: 14,
              },
            }}
          >
            {tabContent.map((item, index) => renderTab(item, index))}
          </Tabs>
        </div>
        <div className="erp-sync-config-screen">{renderSelectedContent()}</div>
      </div>
    </Drawer>
  );
};

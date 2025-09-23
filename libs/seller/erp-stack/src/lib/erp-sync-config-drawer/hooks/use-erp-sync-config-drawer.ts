import { Z_SVGS } from '@zonofi/seller-design-system';
import { useState } from 'react';

export const useErpSyncConfigDrawer = () => {
  const [selectedTab, setSelectedTab] = useState('columnMapping');

  const tabContent = [
    {
      label: 'Column Mapping',
      Icon: Z_SVGS.ERPConfigTabIcon2,
      value: 'columnMapping',
    },
    {
      label: 'Config Setting',
      Icon: Z_SVGS.ERPConfigTabIcon1,
      value: 'configSetting',
    },
  ];

  return { selectedTab, setSelectedTab, tabContent };
};

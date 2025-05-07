import { Z_SVGS } from '@zonofi/seller-design-system';
import { useState } from 'react';

export const useErpSyncConfigDrawer = () => {
  const [selectedTab, setSelectedTab] = useState('columnMapping');

  const tabContent = [
    // {
    //   label: 'Configure',
    //   Icon: Z_SVGS.ERPConfigTabIcon1,
    //   value: 'configure',
    // },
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
    // {
    //   label: 'Download Setup',
    //   Icon: Z_SVGS.ERPConfigTabIcon3,
    //   value: 'download',
    // },
  ];

  return { selectedTab, setSelectedTab, tabContent };
};

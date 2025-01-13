import { SVGS } from '@zonofi/seller-components';
import { useState } from 'react';

export const useErpSyncConfigDrawer = () => {
  const [selectedTab, setSelectedTab] = useState('columnMapping');

  const tabContent = [
    // {
    //   label: 'Configure',
    //   Icon: SVGS.ERPConfigTabIcon1,
    //   value: 'configure',
    // },
    {
      label: 'Column Mapping',
      Icon: SVGS.ERPConfigTabIcon2,
      value: 'columnMapping',
    },
    {
      label: 'Config Setting',
      Icon: SVGS.ERPConfigTabIcon1,
      value: 'configSetting',
    },
    // {
    //   label: 'Download Setup',
    //   Icon: SVGS.ERPConfigTabIcon3,
    //   value: 'download',
    // },
  ];

  return { selectedTab, setSelectedTab, tabContent };
};

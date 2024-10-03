import React, { useState } from 'react';
import { Activity } from '../tabs/activity';
import { Details } from '../tabs/details';

const tabs = ['Details', 'Activity'];
export const useSaleManagementTabs = () => {
  const [selectedTab, setSelectedTab] = useState<string>('Activity');
  const getSelectedTabView = () => {
    switch (selectedTab) {
      case 'Activity':
        return <Activity />;
      case 'Details': // intentional fall back for default case
      default:
        return <Details />;
    }
  };
  return { tabs, selectedTab, setSelectedTab, getSelectedTabView };
};

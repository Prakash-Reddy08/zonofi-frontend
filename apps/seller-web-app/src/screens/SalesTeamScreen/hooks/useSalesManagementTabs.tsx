import React, { useState } from 'react';
import { Activity } from '../tabs/activity';
import { Details } from '../tabs/details';
import { RolesAndAccess } from '../tabs/roles-and-access';

const tabs = ['Details', 'Activity', 'Roles and Access'];
export const useSaleManagementTabs = () => {
  const [selectedTab, setSelectedTab] = useState<string>('Activity');
  const getSelectedTabView = () => {
    switch (selectedTab) {
      case 'Roles and Access':
        return <RolesAndAccess />;
      case 'Activity':
        return <Activity />;
      case 'Details': // intentional fall back for default case
      default:
        return <Details />;
    }
  };
  return { tabs, selectedTab, setSelectedTab, getSelectedTabView };
};

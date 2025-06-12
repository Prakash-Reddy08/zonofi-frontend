import React from 'react';
import { useGroups } from './hooks/use-groups-screen';
import {
  GroupsHeader,
  GroupsCustomerList,
  GroupsSideBar,
} from '@zonofi/commerce-groups-stack';
import './groups-screen.scss';

export const GroupsScreen: React.FC = () => {
  const {
    tabs,
    selectedTab,
    setSelectedTab,
    createGroupDrawerState,
    setCreateGroupDrawerState,
    selectedGroupId,
    setSelectedGroupId,
    selectedCustomerGroupType,
    setSelectedCustomerGroupType,
  } = useGroups();

  return (
    <div className="groups-module-screen">
      <GroupsHeader
        setSelectedTab={setSelectedTab}
        selectedTab={selectedTab}
        tabs={tabs}
      />
      <div className="groups-module-content">
        <GroupsSideBar
          createGroupDrawerState={createGroupDrawerState}
          setCreateGroupDrawerState={setCreateGroupDrawerState}
          selectedGroupId={selectedGroupId}
          setSelectedGroupId={setSelectedGroupId}
          setSelectedCustomerGroupType={setSelectedCustomerGroupType}
        />
        <GroupsCustomerList
          selectedGroupId={selectedGroupId}
          setCreateGroupDrawerState={setCreateGroupDrawerState}
          selectedCustomerGroupType={selectedCustomerGroupType}
        />
      </div>
    </div>
  );
};

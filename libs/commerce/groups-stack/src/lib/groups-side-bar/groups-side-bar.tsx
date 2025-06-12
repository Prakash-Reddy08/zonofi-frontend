import React from 'react';
import { useGroupsSideBar } from './hooks/use-groups-side-bar';
import { CustomerGroupType } from '@zonofi/seller-rtk-store';

interface GroupsSideBarProps {
  createGroupDrawerState: {
    open: boolean;
    type: CustomerGroupType;
  };
  setCreateGroupDrawerState: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      type: CustomerGroupType;
    }>
  >;
  setSelectedGroupId: React.Dispatch<React.SetStateAction<string>>;
  selectedGroupId: string;
  setSelectedCustomerGroupType: React.Dispatch<React.SetStateAction<CustomerGroupType>>
  
}

export const GroupsSideBar: React.FC<GroupsSideBarProps> = ({}) => {
  const {
    foldersData,
    onCreateFolder,
    onMoveFolder,
    onDeleteFolder,
    onRenameFolder,
    onRenameGroup,
    onMoveGroup,
    onDeleteGroup,
  } = useGroupsSideBar({});
  return <div className="group"></div>;
};

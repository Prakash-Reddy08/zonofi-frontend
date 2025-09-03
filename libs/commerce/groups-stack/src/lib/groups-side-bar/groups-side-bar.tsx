import React from 'react';
import { useGroupsSideBar } from './hooks/use-groups-side-bar';
import { CustomerGroupType, FolderItem } from '@zonofi/seller-rtk-store';
import { FormControl, Input, InputAdornment } from '@mui/material';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { GroupsSidebarPanel } from './groups-side-bar-panel';
import './groups-side-bar.scss';

interface GroupsSideBarProps {
  createGroupDrawerState: {
    open: boolean;
    type: CustomerGroupType;
  };
  setCreateGroupDrawerState: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      type: CustomerGroupType;
      groupId: string;
      isEdit: boolean;
    }>
  >;
  setSelectedGroupId: React.Dispatch<React.SetStateAction<string>>;
  selectedGroupId: string;
  setSelectedCustomerGroupType: React.Dispatch<
    React.SetStateAction<CustomerGroupType>
  >;
  selectedCustomerGroupType: CustomerGroupType;
  createGroupResponse: any;
  setSelectedMember: React.Dispatch<
    React.SetStateAction<{
      id: string;
      emojiId: string;
      name: string;
      isAutomatic: boolean;
    }>
  >;
  selectedMember: {
    id: string;
    emojiId: string;
    name: string;
    isAutomatic: boolean;
  };
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
      varient: string;
    }>
  >;
  lastPath: string;
  setOpenWorkflowDrawer: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      id: string;
    }>
  >;
  foldersData: {
    data: FolderItem[];
    isLoading: boolean;
    isError: boolean;
  };
}

export const GroupsSideBar: React.FC<GroupsSideBarProps> = ({
  setCreateGroupDrawerState,
  createGroupDrawerState,
  setSelectedGroupId,
  selectedGroupId,
  setSelectedCustomerGroupType,
  selectedCustomerGroupType,
  setOpenWorkflowDrawer,
  createGroupResponse,
  setSelectedMember,
  selectedMember,
  setWarningModal,
  foldersData,
  lastPath,
}) => {
  const {
    onCreateFolder,
    onMoveFolder,
    onDeleteFolder,
    onRenameFolder,
    onRenameGroup,
    onMoveGroup,
    onDeleteGroup,
    searchText,
    setSearchText,
    finalData,
  } = useGroupsSideBar({
    createGroupResponse,
    setWarningModal,
    lastPath,
    foldersData,
  });

  const options = {
    foldersData: finalData,
    onCreateFolder,
    onMoveFolder,
    onDeleteFolder,
    onRenameFolder,
    onRenameGroup,
    onMoveGroup,
    onDeleteGroup,
    setCreateGroupDrawerState,
    setSelectedCustomerGroupType,
    selectedCustomerGroupType,
    searchText,
    setSelectedGroupId,
    setSelectedMember,
    selectedMember,
    selectedGroupId,
    setOpenWorkflowDrawer,
  };
  return (
    <div className="groups-side-bar">
      <FormControl
        style={{
          borderBottom: '1px solid #BFC0C2',
        }}
      >
        <Input
          style={{
            display: 'flex',
            justifyContent: 'center',
            flex: 1,
            margin: '13px 16px',
            width: 'auto',
            border: '1px solid #D9D9D9',
            borderRadius: 6,
          }}
          className="primary-font-regular"
          disableUnderline={true}
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
          }}
          sx={{ color: '#rgb(36, 43, 53)' }}
          placeholder="Search"
          startAdornment={
            <InputAdornment
              position="end"
              style={{ marginRight: 10, cursor: 'pointer' }}
            >
              <img
                src={SHARED_SVGS.SearchIconNew}
                style={{ width: 22, height: 22 }}
              />
            </InputAdornment>
          }
          endAdornment={
            searchText?.trim()?.length > 0 ? (
              <InputAdornment
                onClick={() => {
                  setSearchText('');
                }}
                position="end"
                style={{ marginRight: 10, cursor: 'pointer' }}
              >
                <CustomSvg
                  svg={SHARED_SVGS.CrossIconComponent}
                  colors={{
                    fill: '#DD360C',
                  }}
                  height={14}
                  width={14}
                />
              </InputAdornment>
            ) : null
          }
        />
      </FormControl>
      <GroupsSidebarPanel {...options} />
    </div>
  );
};

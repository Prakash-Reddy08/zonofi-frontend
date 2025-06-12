import React from 'react';
import { useGroupsSideBar } from './hooks/use-groups-side-bar';
import { CustomerGroupType } from '@zonofi/seller-rtk-store';
import { FormControl, Input, InputAdornment } from '@mui/material';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { GroupsSidebarPanel } from './groups-side-bar-panel';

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

export const GroupsSideBar: React.FC<GroupsSideBarProps> = ({
  setCreateGroupDrawerState,
  createGroupDrawerState,
  setSelectedGroupId,
  selectedGroupId,
  setSelectedCustomerGroupType
}) => {
  const {
    foldersData,
    onCreateFolder,
    onMoveFolder,
    onDeleteFolder,
    onRenameFolder,
    onRenameGroup,
    onMoveGroup,
    onDeleteGroup,
    searchText,
    setSearchText,
  } = useGroupsSideBar({});

  const options = {
    foldersData,
    onCreateFolder,
    onMoveFolder,
    onDeleteFolder,
    onRenameFolder,
    onRenameGroup,
    onMoveGroup,
    onDeleteGroup,
    setCreateGroupDrawerState,
    setSelectedCustomerGroupType
  };
  return (
    <div className="group">
      <FormControl
        style={{
          borderBottom: '1px solid #BFC0C2',
          height: 60,
        }}
      >
        <Input
          style={{
            display: 'flex',
            justifyContent: 'center',
            flex: 1,
            margin: '10px 5px 10px 5px',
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
          placeholder="Search channel or folder"
          startAdornment={
            <InputAdornment
              position="end"
              style={{ marginRight: 10, cursor: 'pointer' }}
            >
              <img src={SHARED_SVGS.SearchIconNew} />
            </InputAdornment>
          }
          endAdornment={
            <InputAdornment
              onClick={() => {
                setSearchText('');
              }}
              position="end"
              style={{ marginLeft: 10, cursor: 'pointer' }}
            >
              <CustomSvg
                svg={SHARED_SVGS.CrossIconComponent}
                colors={{
                  fill: '#DD360C',
                }}
              />
            </InputAdornment>
          }
        />
        <GroupsSidebarPanel {...options} />
      </FormControl>
    </div>
  );
};

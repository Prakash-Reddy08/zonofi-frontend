import { Drawer } from '@mui/material';
import { CustomerGroupType, FolderItem } from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import React from 'react';
import './create-group-drawer.scss';
import { GetString, ZoButton, ZoInputText } from '@zonofi/zo-components';
import { useCreateGroup } from './hooks/use-create-group-drawer';
import { ArrowDropDown as ArrowDropDownIcon } from '@mui/icons-material';
import {
  Box,
  Popover,
  Tabs,
  Tab,
  InputBase,
  IconButton,
  Grid,
  Button,
} from '@mui/material';
import FolderSelect from '../folder-select/folder-select';

interface CreateGroupDrawerProps {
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
  selectedCustomerGroupType: CustomerGroupType;
  onCreateGroup: (payload: {
    name: string;
    emojiId: string;
    customerGroupType: CustomerGroupType;
  }) => void;
  selectedGroupId: string;
  setSelectedGroupId: React.Dispatch<React.SetStateAction<string>>;
  folders: FolderItem[];
  onCreateFolder: (payload: {
    name: string;
    parentId: string;
    type: CustomerGroupType;
  }) => void;
}

export const CreateGroupDrawer: React.FC<CreateGroupDrawerProps> = ({
  createGroupDrawerState,
  setCreateGroupDrawerState,
  selectedCustomerGroupType,
  onCreateGroup,
  selectedGroupId,
  setSelectedGroupId,
  folders,
  onCreateFolder,
}) => {
  const {
    filteredEmojis,
    routeName,
    setRouteName,
    emojiData,
    setEmojiData,
    pickerAnchor,
    setCategory,
    openPicker,
    closePicker,
    CATEGORY_ICONS,
    search,
    setSearch,
    category,
    getUnifiedCode,
    segmentName,
    setSegmentName,
  } = useCreateGroup();
  return (
    <Drawer
      open={createGroupDrawerState.open}
      onClose={() => {
        setCreateGroupDrawerState({
          open: false,
          type: 'ROUTE',
        });
      }}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
          zIndex: 999999,
          backgroundColor: '#ecf0f4',
        },
      }}
    >
      <div className="create-group-form-header">
        <GetString
          text={`Create ${
            selectedCustomerGroupType === 'ROUTE' ? 'Route' : 'Segment'
          }`}
          fontStyle="semibold"
          fontSize="14px"
        />

        <CustomSvg
          svg={SHARED_SVGS.CloseIconNewComp}
          colors={{
            fill: '#262626',
          }}
          className={`create-group-drawer-close-button`}
          onClick={() => {
            setCreateGroupDrawerState({
              open: false,
              type: 'ROUTE',
            });
          }}
        />
      </div>

      <div className="create-route-panel">
        <ZoInputText
          title={
            selectedCustomerGroupType === 'ROUTE'
              ? 'RpouteName'
              : 'Segment Name'
          }
          name={
            selectedCustomerGroupType === 'ROUTE' ? 'routeName' : 'segmentName'
          }
          value={
            selectedCustomerGroupType === 'ROUTE' ? routeName : segmentName
          }
          placeholder="Enter"
          startAdornment={
            <IconButton
              size="small"
              onClick={openPicker}
              className="emoji-button"
            >
              <span className="emoji-char">{emojiData.char}</span>
              <ArrowDropDownIcon fontSize="small" />
            </IconButton>
          }
          inputFieldProps={{
            name: '',
            value:
              selectedCustomerGroupType === 'ROUTE' ? routeName : segmentName,
            onChange: (e) =>
              selectedCustomerGroupType === 'ROUTE'
                ? setRouteName(e.target.value)
                : setSegmentName(e.target.value),
          }}
          onFocus={() => {}}
          onBlur={(val) => {}}
        />

        <Popover
          open={!!pickerAnchor}
          anchorEl={pickerAnchor}
          onClose={closePicker}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          classes={{ paper: 'emoji-picker__paper' }}
          style={{
            width: '300px',
            height: '260px',
          }}
          sx={{
            width: '300px',
            height: '260px',
          }}
        >
          {/* search, tabs unchanged */}
          <InputBase
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="emoji-picker__search"
          />
          <Tabs
            value={category}
            onChange={(_, v) => setCategory(v)}
            variant="scrollable"
            scrollButtons="auto"
            className="emoji-picker__tabs"
          >
            {Object.entries(CATEGORY_ICONS).map(([key, icon]) => (
              <Tab
                key={key}
                value={key}
                icon={icon}
                className="emoji-picker__tab"
              />
            ))}
          </Tabs>
          <Grid container spacing={1} className="emoji-picker__grid">
            {filteredEmojis.map((ch) => (
              <Grid item xs={2} key={ch}>
                <Box
                  className="emoji-picker__item"
                  onClick={() => {
                    // **here** we store id + char
                    setEmojiData({ char: ch, id: getUnifiedCode(ch) });
                    closePicker();
                  }}
                >
                  {ch}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Popover>

        <FolderSelect
          options={folders}
          selectedId={selectedGroupId}
          onSelect={(id) => setSelectedGroupId(id)}
          onCreate={({ name, parentId, type }) =>
            onCreateFolder({ name, parentId, type })
          }
          createType={selectedCustomerGroupType}
        />
      </div>

      <div
        className="form-actions"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '1rem',
          paddingLeft: '24px',
          paddingRight: '24px',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'space-around',
          zIndex: 99,
          margin: 0,
          width: '100%',
          boxSizing: 'border-box',
          backgroundColor: '#132c45',
        }}
      >
        <ZoButton
          className="font-semiBold"
          style={{ width: '48%' }}
          label="Cancel"
          variant="secondary"
          size="medium"
          shape="squared"
          startIcon={<SHARED_SVGS.CloseRedIcon width={16} height={16} />}
          onClick={() => {
            setCreateGroupDrawerState({
              open: false,
              type: selectedCustomerGroupType,
            });
          }}
        />

        <div style={{ position: 'relative', flex: 1 }}>
          <ZoButton
            className="font-semiBold"
            label={'Save'}
            variant="primary"
            size="medium"
            shape="squared"
            // disabled={isLoading || isLoadingProduct}
            onClick={() => {
              onCreateGroup({
                name:
                  selectedCustomerGroupType === 'ROUTE'
                    ? routeName
                    : segmentName,
                emojiId: emojiData?.id,
                customerGroupType: selectedCustomerGroupType,
              });
            }}
          />
        </div>
      </div>
    </Drawer>
  );
};

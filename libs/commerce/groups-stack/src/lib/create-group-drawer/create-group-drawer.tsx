import { Drawer } from '@mui/material';
import { CustomerGroupType, FolderItem } from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import React from 'react';
import './create-group-drawer.scss';
import { GetString, ZoButton, ZoInputText } from '@zonofi/zo-components';
import { useCreateGroup } from './hooks/use-create-group-drawer';
import { ArrowDropDown as ArrowDropDownIcon } from '@mui/icons-material';
import emojiData from '@emoji-mart/data';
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
import Picker from '@emoji-mart/react';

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
    emojiPickerShown,
    routeName,
    setRouteName,
    segmentName,
    setSegmentName,
    handleEmojiInsertion,
    setEmojiPickerShown,
    emoji,
    pickerRef,
  } = useCreateGroup();

  console.log('emoji', emoji, emojiPickerShown);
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
              ? 'Route Name'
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
              onClick={() => {
                setEmojiPickerShown(true);
              }}
              className="emoji-button create__group-emoji"
            >
              <span className="emoji-char">{emoji}</span>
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

        {emojiPickerShown && (
          <div
            className="input__emoji-picker"
            ref={pickerRef}
            style={{ left: 'unset' }}
          >
            {React.cloneElement(
              <Picker
                data={emojiData}
                theme={'light'}
                previewPosition={'none'}
              />,
              {
                onEmojiSelect: handleEmojiInsertion,
              }
            )}
          </div>
        )}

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
                emojiId: emoji,
                customerGroupType: selectedCustomerGroupType,
              });
            }}
          />
        </div>
      </div>
    </Drawer>
  );
};

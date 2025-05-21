import { Drawer } from '@mui/material';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  Tooltip,
} from '@zonofi/shared';
import React from 'react';
import './custom-fields-drawer.scss';
import { useCustomFieldsDrawer } from './hooks/use-custom-fields-drawer';
import {
  ActionsMenu,
  CustomFieldsDrawerEmptyState,
  CustomFieldsDrawerNoSearchResults,
} from './common';
import { Attribute } from '@zonofi/seller-rtk-store';
import { ZoInputText, ZoTooltip } from '@zonofi/zo-components';
import { Toast } from '@zonofi/seller-design-system';

interface CustomFieldsDrawerProps {
  displayListDrawer: boolean;
  onCloseDrawer: () => void;
  onAddNewClick: () => void;
  setEditDetails: (val: { id: string; type: 'create' | 'edit' }) => void;
  setToastObj: (val: { displayToast: boolean; toastMessage: string }) => void;
  setDisplayListDrawer: (val: boolean) => void;
}

export const CustomFieldsDrawer: React.FC<CustomFieldsDrawerProps> = ({
  displayListDrawer,
  onCloseDrawer,
  onAddNewClick,
  setEditDetails,
  setToastObj,
  setDisplayListDrawer,
}) => {
  const {
    length,
    columns,
    isLoading,
    searchKey,
    attributes,
    errorToast,
    setSearchKey,
    setErrorToast,
    onDeleteClick,
    deleteAttribute,
    deletePopupIndex,
    onCloseDeletePopup,
    handleEnterKeySearch,
  } = useCustomFieldsDrawer({
    displayListDrawer: displayListDrawer,
    setToastObj: setToastObj,
  });

  const getFieldsData = () => {
    const data = attributes?.map((item, index) => {
      const displayName = item?.displayName;
      const shortenedName =
        displayName.length > 15
          ? displayName.slice(0, 15) + '...'
          : displayName;
      return {
        displayName: (
          <ZoTooltip title={displayName} placement="left">
            <span className="table-field">{shortenedName}</span>
          </ZoTooltip>
        ),
        type: item?.type,
        actions: (
          <ActionsMenu
            onEditClick={() => {
              setDisplayListDrawer(false);
              setEditDetails({
                id: item?.id,
                type: 'edit',
              });
            }}
            onDeleteClick={() => {
              onDeleteClick(index);
            }}
            id={item?.id}
            deleteAttribute={deleteAttribute}
            index={index}
            deletePopupIndex={deletePopupIndex}
            onCloseDeletePopup={onCloseDeletePopup}
          />
        ),
      };
    });

    return data;
  };

  return (
    <div className="custom-fields-drawer primary-font-regular">
      <div className="custom-fields-drawer-header">
        <div className="custom-fields-drawer-header-left">
          <span className="custom-fields-drawer-header-left-heading primary-font-semibold">
            Custom Fields
          </span>
        </div>
        <div className="custom-fields-drawer-header-right">
          <div
            className="custom-fields-drawer-header-right-add-btn"
            onClick={onAddNewClick}
          >
            <img
              src={SHARED_SVGS.AddCircleBlueIcon}
              alt=""
              className="custom-fields-drawer-header-right-add-btn-icon"
            />
            <span className="custom-fields-drawer-header-right-add-btn-text primary-font-semibold">
              Add New
            </span>
          </div>
          <img
            src={SHARED_SVGS.closeBlackIcon}
            alt=""
            className="custom-fields-drawer-header-right-close"
            onClick={onCloseDrawer}
          />
        </div>
      </div>
      <div className="custom-fields-drawer-body">
        <div className="custom-fields-drawer-body-header">
          <div className="custom-fields-drawer-body-header-left">
            <span className="custom-fields-drawer-body-header-left-text primary-font-semibold">{`Added Fields (${length})`}</span>
          </div>
          <div className="custom-fields-drawer-body-header-right">
            <ZoInputText
              name=""
              onBlur={() => {}}
              placeholder="Search"
              value={searchKey}
              inputFieldProps={{
                onChange: (e) => {
                  const value = e.target.value;
                  setSearchKey(value);
                },
                style: {
                  height: '16px',
                },
              }}
              onKeyDown={handleEnterKeySearch}
              startAdornment={<img src={SHARED_SVGS.SearchIcon} />}
            />
          </div>
        </div>
        <div className="custom-fields-drawer-body-table">
          {isLoading ? (
            <TableSkeleton columnCount={2} />
          ) : length > 0 ? (
            <AllInclusiveTable
              columns={columns}
              data={getFieldsData() || []}
              wrapperClassName="fixActionColumn"
              isLastColumnFixed={true}
            />
          ) : searchKey.length === 0 ? (
            <CustomFieldsDrawerEmptyState onClick={onAddNewClick} />
          ) : (
            <CustomFieldsDrawerNoSearchResults />
          )}
        </div>
      </div>
      <Toast
        open={errorToast.toastOpen}
        setToast={() =>
          setErrorToast({
            ...errorToast,
            toastTitle: '',
            toastMsg: '',
            toastOpen: false,
          })
        }
        title={errorToast.toastTitle}
        description={errorToast.toastMsg}
        toastType={errorToast.toastType}
      />
    </div>
  );
};

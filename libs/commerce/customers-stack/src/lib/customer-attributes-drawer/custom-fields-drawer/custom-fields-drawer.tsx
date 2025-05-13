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
import { ActionsMenu, CustomFieldsDrawerEmptyState } from './common';
import { Attribute } from '@zonofi/seller-rtk-store';
import { ZoTooltip } from '@zonofi/zo-components';

interface CustomFieldsDrawerProps {
  displayListDrawer: boolean;
  onCloseDrawer: () => void;
  onAddNewClick: () => void;
  setEditDetails: (val: { id: string; type: 'create' | 'edit' }) => void;
  setDisplayListDrawer: (val: boolean) => void;
}

export const CustomFieldsDrawer: React.FC<CustomFieldsDrawerProps> = ({
  displayListDrawer,
  onCloseDrawer,
  onAddNewClick,
  setEditDetails,
  setDisplayListDrawer,
}) => {
  const { columns, attributes, length, isLoading } = useCustomFieldsDrawer({
    displayListDrawer: displayListDrawer,
  });

  const getFieldsData = () => {
    const data = attributes?.map((item) => {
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
            onDeleteClick={() => {}}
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
          ) : (
            <CustomFieldsDrawerEmptyState onClick={onAddNewClick} />
          )}
        </div>
      </div>
    </div>
  );
};

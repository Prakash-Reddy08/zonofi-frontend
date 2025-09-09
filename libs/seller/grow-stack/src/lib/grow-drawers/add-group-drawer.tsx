import { Drawer } from '@mui/material';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './add-group-drawer.scss';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
interface AddGroupDrawerProps {
  onCloseDrawer: () => void;
}
export const AddGroupDrawer: React.FC<AddGroupDrawerProps> = ({
  onCloseDrawer,
}) => {
  return (
    <Drawer
      open={true}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          overflowX: 'hidden',
          display: 'flex',
          flex: '1',
          flexDirection: 'column',
          backgroundColor: '#ECF0F5',
          zIndex: 999999,
        },
      }}
      onClose={onCloseDrawer}
      className="grow-dashboard-add-group"
    >
      <div className="grow-dashboard-add-group-header">
        <span className="grow-dashboard-add-group-header-title primary-font-semibold">
          Add Group to Marketing
        </span>
        <img
          src={SHARED_SVGS.CloseIconNew}
          className={`grow-dashboard-add-group-header-close-button`}
          onClick={() => {
            onCloseDrawer();
          }}
          alt=""
        />
      </div>
      <div className="grow-dashboard-add-group-body">
        <ZoInputText
          inputFieldProps={{
            onChange: () => {},
            value: '',
            placeholder: 'Search',
          }}
          name="search"
          onBlur={() => {}}
          startAdornment={<img src={SHARED_SVGS.SearchIcon} alt="" />}
        />
        <div className="grow-dashboard-add-group-body-list">
          <div className="grow-dashboard-add-group-body-list-item">
            <div className="grow-dashboard-add-group-body-list-item-left primary-font-regular">
              <img src={SHARED_SVGS.CheckBoxDefault} alt="" />
              New
            </div>
            <div className="grow-dashboard-add-group-body-list-item-right primary-font-regular">
              <img src={SHARED_SVGS.CustomersIconNew} alt="" />
              customers
            </div>
          </div>
        </div>
      </div>
      <div className="grow-dashboard-add-group-footer">
        <ZoButton label={'Cancel'} variant="secondary" onClick={() => {}} />
        <ZoButton label={'Add Group'} onClick={() => {}} />
      </div>
    </Drawer>
  );
};

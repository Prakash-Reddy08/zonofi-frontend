import Drawer from '@mui/material/Drawer';
import React from 'react';
import './create-group-drawer.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  ZoButton,
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
} from '@zonofi/zo-components';

interface CreateGroupDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CreateGroupDrawer: React.FC<CreateGroupDrawerProps> = ({
  open,
  onClose,
}) => {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor={'right'}
      PaperProps={{
        sx: {
          width: '430px',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      <div className="create-group-drawer">
        <div className="create-group-drawer-header">
          <span className="create-group-drawer-header-text primary-font-semibold">
            Create New Group
          </span>
          <img
            src={SHARED_SVGS.CrossIcon}
            alt=""
            className="create-group-drawer-header-icon"
          />
        </div>
        <div className="create-group-drawer-body">
          <div className="group-details">
            <div className="group-details-header">
              <span className="group-details-header-text primary-font-semibold">
                Group Details
              </span>
            </div>
            <div className="group-details-body">
              <div className="group-details-body-add"></div>
              <ZoInputText
                onBlur={() => {}}
                title="Group Name"
                required={true}
                name=""
              />
              <ZoSelect
                title={'Group Type'}
                options={[]}
                onSelectValue={() => {}}
                value={undefined}
                placeholder={'Select'}
                required={true}
              />
              <ZoInputTextArea
                title={'Description'}
                onChange={() => {}}
                placeholder="Enter"
                minRows={4}
              />
            </div>
          </div>
          <div className="group-members">
            <div className="group-members-header">
              <div className="group-members-header-left">
                <span className="group-members-header-left-text primary-font-semibold">{`Members (${0})`}</span>
              </div>
              <div className="group-members-header-right">
                <img src={SHARED_SVGS.AddBlueIcon} alt="" />
                <span className="group-members-header-right-text primary-font-semibold">
                  Add
                </span>
              </div>
            </div>
            <div className="group-members-body"></div>
          </div>
        </div>
        <div className="create-group-drawer-footer">
          <ZoButton
            className="cancel-btn"
            onClick={() => {}}
            label={'Cancel'}
          />
          <ZoButton
            className="create-btn"
            onClick={() => {}}
            label={'Create'}
          />
        </div>
      </div>
    </Drawer>
  );
};

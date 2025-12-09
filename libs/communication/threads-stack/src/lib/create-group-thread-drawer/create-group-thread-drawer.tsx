import React from 'react';
import './create-group-thread-drawer.scss';
import {
  AvatarSizeVariants,
  ZoAvatar,
  ZoButton,
  ZoInputText,
  ZoInputTextArea,
} from '@zonofi/zo-components';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { Drawer } from '@mui/material';
import { useCreateGroupThreadDrawer } from './hooks/use-create-group-thread-drawer';
import { GroupTypeDropdown } from './components';
import { isEmpty } from 'lodash';
import { CreateGroupDrawerState } from '@zonofi/seller-rtk-store';

interface CreateGroupThreadDrawerProps {
  openCreateGroupDrawer: CreateGroupDrawerState;
  onClose: () => void;
  onOpenAddMemberDrawer: () => void;
  groupCustomers: any[];
  groupTeamMembers: any[];
  removeCustomers: (ids: string[]) => void;
  removeTeamMembers: (ids: string[]) => void;
  setGroupCreationToast: (val: { display: boolean; message: string }) => void;
  resetDrawerState: boolean;
}

export const CreateGroupThreadDrawer: React.FC<
  CreateGroupThreadDrawerProps
> = ({
  openCreateGroupDrawer,
  onClose,
  onOpenAddMemberDrawer,
  groupCustomers,
  groupTeamMembers,
  removeCustomers,
  removeTeamMembers,
  setGroupCreationToast,
  resetDrawerState,
}) => {
  const {
    groupDetails,
    isLoading,
    onCreateGroupClick,
    onUpdateValue,
    channelType,
  } = useCreateGroupThreadDrawer({
    openCreateGroupDrawer: openCreateGroupDrawer,
    groupCustomers: groupCustomers,
    groupTeamMembers: groupTeamMembers,
    onClose: onClose,
    setGroupCreationToast: setGroupCreationToast,
    resetDrawerState: resetDrawerState,
  });
  return (
    <Drawer
      open={openCreateGroupDrawer?.open}
      onClose={onClose}
      anchor="right"
      sx={{
        zIndex: '120',
      }}
      PaperProps={{
        sx: {
          maxWidth: '460px',
          minWidth: '380px',
          overflowX: 'hidden',
          zIndex: 999999,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <div className="create-group-thread-drawer">
        <div className="create-group-thread-drawer-header">
          <span className="create-group-thread-drawer-header-text primary-font-semibold">
            {openCreateGroupDrawer?.drawer === 'new' ? 'Create' : 'Edit'} Group
          </span>
          <img
            src={SHARED_SVGS.CloseIconNew}
            alt=""
            className="create-group-thread-drawer-header-icon"
            onClick={onClose}
          />
        </div>
        <div className="create-group-thread-drawer-body">
          <div className="group-details">
            <div className="group-details-header">
              <span className="group-details-header-text primary-font-semibold">
                Group Details
              </span>
            </div>
            <div className="group-details-body">
              <ZoInputText
                name="group name"
                title="Group Name"
                required={true}
                onBlur={() => {}}
                value={groupDetails?.groupName}
                inputFieldProps={{
                  placeholder: 'Enter Group Name',
                  onChange: (e) => {
                    const value = e.currentTarget.value;
                    onUpdateValue('groupName', value);
                  },
                }}
                customZoInputContainerTitle={{ fontSize: '12px' }}
              />
              <GroupTypeDropdown
                onUpdateValue={onUpdateValue}
                channelType={channelType ?? null}
              />
              <ZoInputTextArea
                onChange={(e) => {
                  const value = e.currentTarget.value;

                  const wordCount = value.trim().split(/\s+/).length;
                  if (wordCount > 300) return;

                  onUpdateValue('description', value);
                }}
                title="Description"
                constraintIndicator="Max 300 words"
                minRows={4}
                charLimit={300}
                maxRows={4}
                placeholder="Enter Group Description"
                hideResize={true}
                value={groupDetails?.description}
                inputTextAreaTitleStyle={{ fontSize: '12px' }}
              />
            </div>
          </div>
          <div className="group-members">
            <div className="group-members-header">
              <span className="group-members-header-text primary-font-semibold">
                {`Members (${
                  groupTeamMembers?.length + groupCustomers?.length
                })`}
              </span>
              <div
                className="group-members-header-btn"
                onClick={onOpenAddMemberDrawer}
              >
                <img
                  src={SHARED_SVGS.AddCircle}
                  alt=""
                  className="group-members-header-btn-icon"
                />
                <span className="group-members-header-btn-text primary-font-semibold">
                  Add
                </span>
              </div>
            </div>
            {!isEmpty(groupTeamMembers) || !isEmpty(groupCustomers) ? (
              <div className="group-members-list">
                {groupTeamMembers?.map((member) => (
                  <div className="group-team-member" key={member?.id}>
                    <div className="team-member-container">
                      <ZoAvatar
                        title={
                          typeof member?.name === 'string'
                            ? member?.name
                            : 'Default Title'
                        }
                        shape="round"
                        variant={AvatarSizeVariants.LARGE}
                      />
                      <div className="team-member-container-right">
                        <span className="team-member-container-right-name primary-font-regular">
                          {member?.name}
                        </span>
                        <div className="team-member-container-right-below">
                          <span className="team-member-container-right-below-mobile primary-font-regular">
                            {`+${member?.mobile}`} • {member?.userType}
                          </span>
                        </div>
                      </div>
                    </div>
                    <img
                      src={SHARED_SVGS.TrashIconNew}
                      alt=""
                      className="group-team-member-icon"
                      onClick={() => {
                        removeTeamMembers([member?.id]);
                      }}
                    />
                  </div>
                ))}
                {groupCustomers?.map((member) => (
                  <div className="group-team-member" key={member?.id}>
                    <div className="team-member-container">
                      <ZoAvatar
                        title={
                          typeof member?.name === 'string'
                            ? member?.name
                            : 'Default Title'
                        }
                        shape="round"
                        variant={AvatarSizeVariants.LARGE}
                      />
                      <div className="team-member-container-right">
                        <span className="team-member-container-right-name primary-font-regular">
                          {member?.name}
                        </span>
                        <div className="team-member-container-right-below">
                          <span className="team-member-container-right-below-mobile primary-font-regular">
                            {`+${member?.mobile}`} • Customer
                          </span>
                        </div>
                      </div>
                    </div>
                    <img
                      src={SHARED_SVGS.TrashIconNew}
                      alt=""
                      className="group-team-member-icon"
                      onClick={() => {
                        removeCustomers([member?.id]);
                      }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="group-members-empty">
                <img
                  src={SHARED_PNGS.NoCustomers}
                  alt=""
                  className="group-members-empty-image"
                />
                <span className="group-members-empty-text primary-font-regular">
                  No group members added yet
                </span>
                <ZoButton
                  onClick={onOpenAddMemberDrawer}
                  label={'Add'}
                  startIcon={<SHARED_SVGS.AddIconComponent />}
                  className="group-members-empty-btn"
                />
              </div>
            )}
          </div>
        </div>
        <div className="create-group-thread-drawer-footer">
          <ZoButton onClick={onClose} label={'Cancel'} className="cancel-btn" />
          <ZoButton
            onClick={onCreateGroupClick}
            label={`${openCreateGroupDrawer?.drawer === 'new' ? 'Create' : 'Update'}`}
            className="create-btn"
            isLoading={isLoading}
          />
        </div>
      </div>
    </Drawer>
  );
};

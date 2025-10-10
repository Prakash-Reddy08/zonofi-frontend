import { Drawer } from '@mui/material';
import './assign-team-member-drawer.scss';

import { SHARED_SVGS } from '@zonofi/shared';
import { ToastMessageProps, ZoButton } from '@zonofi/zo-components';
import React, { useMemo } from 'react';
import { ConversationModalState, ModalContentItemData } from '../types';
import { Avatar, SearchBar } from '../../components';
import { useAssignTeamMember } from '../hooks';
import { ReactComponent as UserFilled } from '@zonofi/svg-icons/user-filled.svg';
import { ConversationData } from '@zonofi/seller-rtk-store';
import { ModalContentsList } from './assign-team-member-drawer-contents-list';

interface AssignTeamMemberDrawerProps {
  openDrawer?: boolean;
  onClose?: () => void;
  modalState: ConversationModalState;
  updateConversations: (item: ConversationData) => void;
  conversationId: string;
  setToast: React.Dispatch<React.SetStateAction<ToastMessageProps>>;
  setLoading?: (val: boolean) => void;
}

export const AssignTeamMemberDrawer: React.FC<AssignTeamMemberDrawerProps> = ({
  openDrawer = false,
  onClose = () => {},
  modalState,
  updateConversations,
  conversationId,
  setToast,
  setLoading = () => {},
}) => {
  const {
    teamMemberData,
    onUpdateAssignee,
    assignedTeamMembers,
    selectedTeamMember,
    setSelectedTeamMember,
    selectedTeamMemberType,
    setSelectedTeamMemberType,
  } = useAssignTeamMember({
    updateConversations,
    setToast,
    modalState,
    setLoading,
  });

  const assignedData: ModalContentItemData[] = useMemo(
    () =>
      assignedTeamMembers?.length > 0
        ? assignedTeamMembers?.map(({ teamMemberId, teamMemberName }) => ({
            id: teamMemberId,
            title: teamMemberName,
            icon: <Avatar id={teamMemberId} title={teamMemberName} />,
            onPress: () => {},
          }))
        : [
            {
              title: 'None',
              onPress: () => {},
              icon: (
                <div className="assigned-none">
                  <UserFilled color="#8C8C8C" />
                </div>
              ),
            },
          ],
    [assignedTeamMembers]
  );

  const teamMembers: ModalContentItemData[] = useMemo(
    () =>
      teamMemberData?.map(({ id, name, mobile, userType, teamMemberRole }) => ({
        id: id,
        title: name,
        icon: <Avatar id={id} title={name} />,
        description: `+${mobile.slice(1, 3)} ${mobile.slice(3)} • ${
          userType === null
            ? 'Team Owner'
            : userType === 'M'
            ? 'Member'
            : userType
        } • ${teamMemberRole?.[0]?.title}`,
        type:
          selectedTeamMemberType?.id === id && selectedTeamMemberType?.type
            ? selectedTeamMemberType?.type
            : undefined,
        isSelected: selectedTeamMember?.id === id,
        onPress: () => {
          setSelectedTeamMember({ id, title: name });
        },
      })),
    [teamMemberData, selectedTeamMember]
  );

  return (
    <Drawer
      open={openDrawer}
      onClose={() => {
        onClose?.();
      }}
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
      className="grow-dashboard-add-group"
    >
      <div className="assign-team-member-header">
        <div className="assign-team-member-header-info">
          <span className="assign-team-member-header-info-header primary-font-semibold seller-font-size-medium">
            Assign Team Member
          </span>
          <span className="assign-team-member-header-info-description primary-font-regular seller-font-size-regular">
            Choose the owner and watchers to the conversation
          </span>
        </div>
        <img
          src={SHARED_SVGS.CloseIconNew}
          alt="close drawer icon"
          width={16}
          height={16}
          onClick={onClose}
        />
      </div>
      <div className="assign-team-member-body">
        <div className="assign-team-member-body-container">
          <div className="assign-team-member-body-container-search-container">
            <SearchBar
              placeholderText={'Search Team Member'}
              className="assign-modal-search-bar"
            />
          </div>
          <ModalContentsList
            data={teamMembers}
            showSelection={true}
            emptyView={<></>}
            selectedTeamMemberType={selectedTeamMemberType}
            setSelectedTeamMemberType={setSelectedTeamMemberType}
          />
        </div>
      </div>
      <div className="assign-team-member-footer">
        <ZoButton
          label={'Cancel'}
          className="primary-font-semiBold seller-font-size-medium assign-team-member-footer-cancel"
          onClick={onClose}
          variant="secondaryDanger"
        />
        <ZoButton
          label={'Modify'}
          className="primary-font-semiBold seller-font-size-medium assign-team-member-footer-modify"
          onClick={() => {
            onUpdateAssignee({
              conversationId,
              teamMemberId: selectedTeamMember?.id,
              teamMemberName: selectedTeamMember?.title,
              ...(selectedTeamMemberType?.type && {
                type: selectedTeamMemberType?.type,
              }),
            });
            onClose?.();
          }}
          variant="primary"
        />
      </div>
    </Drawer>
  );
};

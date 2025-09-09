import { Drawer } from '@mui/material';
import './assign-team-member-drawer.scss';

import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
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
}

export const AssignTeamMemberDrawer: React.FC<AssignTeamMemberDrawerProps> = ({
  openDrawer = false,
  onClose = () => {},
  modalState,
  updateConversations,
  conversationId,
}) => {
  const { conversation, open, variant } = modalState;

  const assignedTeamMembers = useMemo(() => {
    return conversation?.metadata?.assignedTo ?? [];
  }, [conversation?.metadata?.assignedTo]);

  const { teamMemberData, onUpdateAssignee } = useAssignTeamMember({
    assigned: assignedTeamMembers,
    open,
    updateConversations,
    // toast,
    // setToast,
  });

  const assignedData: ModalContentItemData[] = useMemo(
    () =>
      assignedTeamMembers?.length > 0
        ? assignedTeamMembers.map(({ teamMemberId, teamMemberName }) => ({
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
      teamMemberData.map(({ id, name, mobile, userType, teamMemberRole }) => ({
        title: name,
        icon: <Avatar id={id} title={name} />,
        description: `+${mobile.slice(1, 3)} ${mobile.slice(3)} • ${
          userType === null
            ? 'Team Owner'
            : userType === 'M'
            ? 'Member'
            : userType
        } • ${teamMemberRole?.[0]?.title}`,
        onPress: () => {
          onUpdateAssignee({ conversationId, teamMemberId: id });
          onClose();
        },
      })),
    [teamMemberData, conversationId]
  );

  return (
    <Drawer
      open={open}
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
        <span className="primary-font-semibold seller-font-size-medium">
          Assign Team Member
        </span>
        <img
          src={SHARED_SVGS.CloseCrossIcon}
          alt="close drawer icon"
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
          <div className="assign-team-member-body-container-section">
            <div className="assign-team-member-body-container-section-title primary-font-semibold seller-font-size-regular">
              ASSIGNED
            </div>
            <ModalContentsList data={assignedData} showSelection={false} />
          </div>
          <div className="assign-team-member-body-container-section">
            <div className="assign-team-member-body-container-section-title primary-font-semibold seller-font-size-regular">
              SUGGESTED
            </div>
            <ModalContentsList
              data={teamMembers}
              showSelection={true}
              emptyView={<></>}
            />
          </div>
        </div>
      </div>
      <div className="assign-team-member-footer">
        <ZoButton
          label={'Cancel'}
          className="primary-font-semiBold seller-font-size-medium assign-team-member-footer-cancel"
          onClick={onClose}
          variant="secondary"
        />
        <ZoButton
          label={'Modify'}
          className="primary-font-semiBold seller-font-size-medium assign-team-member-footer-modify"
          onClick={() => {}}
          variant="primary"
        />
      </div>
    </Drawer>
  );
};

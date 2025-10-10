import React, { useMemo, useState } from 'react';
import './assigned-team-members-modal.scss';
import {
  ConversationAssignee,
  ConversationAssigneType,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, Spinner } from '@zonofi/shared';
import { Avatar } from '../../components';

interface AssignedTeamMembersModal {
  assignedTeamMembers: ConversationAssignee[];
  conversationId?: string;
  onDeleteTeamMember?: ({
    teamMemberId,
    conversationId,
    teamMemberName,
    status,
    exec,
  }: {
    teamMemberId: string;
    conversationId: string;
    teamMemberName: string;
    status?: 'add' | 'remove' | undefined;
    exec?: () => void;
  }) => void;
  onAssignTeamMembers?: () => void;
  onClose?: () => void;
  loading?: boolean;
}

export const AssignedTeamMembersModal: React.FC<AssignedTeamMembersModal> = ({
  assignedTeamMembers,
  conversationId = '',
  onDeleteTeamMember = () => {},
  onAssignTeamMembers = () => {},
  onClose = () => {},
  loading = false,
}) => {
  const [toDelete, setToDelete] = useState<string>();

  const assignTeamMembersWhoAreOwner = useMemo(
    () =>
      assignedTeamMembers?.filter(
        (member) => member?.role === ConversationAssigneType.MEMBER
      ),
    [assignedTeamMembers]
  );

  const assignedTeamMembersWhoAreWatcher = useMemo(
    () =>
      assignedTeamMembers?.filter(
        (member) => member?.role === ConversationAssigneType.VIEWER
      ),
    [assignedTeamMembers]
  );

  return (
    <>
      <div className="assign-team-members-modal">
        <div className="assign-team-members-modal-header">
          <span className="assign-team-members-modal-header-title primary-font-semibold seller-font-size-medium">
            Assign Team Members
          </span>
          <div
            className="assign-team-members-modal-header-assign-btn"
            onClick={() => {
              onAssignTeamMembers();
              onClose();
            }}
          >
            <img
              src={SHARED_SVGS.AssignTeamMemberBtn}
              width={18}
              height={18}
              alt="assign item member btn"
            />
            <span className="assign-team-members-modal-header-assign-btn-text primary-font-semibold seller-font-size-regular">
              Assign More
            </span>
          </div>
        </div>
        <div className="assign-team-members-modal-content">
          <div className="assign-team-members-modal-content-assign">
            <span className="assign-team-members-modal-content-assign-heading primary-font-regular seller-font-size-small">
              Owner
            </span>
            {assignTeamMembersWhoAreOwner?.length > 0 ? (
              assignTeamMembersWhoAreOwner?.map((member) => {
                return (
                  <div
                    className="assign-team-members-modal-content-assign-member"
                    key={member?.teamMemberId}
                  >
                    <Avatar title={member?.teamMemberName} />
                    <div className="assign-team-members-modal-content-assign-member-info">
                      <span className="primary-font-regular seller font-size-regular">
                        {member.teamMemberName}
                      </span>
                      {toDelete === member?.teamMemberId && loading ? (
                        <Spinner color="#32A7E8" size="small" />
                      ) : (
                        <span className="deleteIcon">
                          <SHARED_SVGS.DeleteIcon
                            width={20}
                            height={20}
                            color="#dd360c"
                            className="assign-team-members-modal-content-assign-member-info-delete"
                            onClick={() => {
                              setToDelete(member?.teamMemberId);
                              onDeleteTeamMember({
                                teamMemberId: member?.teamMemberId,
                                conversationId,
                                teamMemberName: member?.teamMemberName,
                                status: 'remove',
                                exec: () => {
                                  onClose();
                                },
                              });
                            }}
                          />
                        </span>
                      )}
                      {/* <span className="primar-font-regular seller-font-size-small"></span> */}
                    </div>
                  </div>
                );
              })
            ) : (
              <span className="assign-team-members-modal-content-assign-member empty primary-font-regular">
                No owner assigned
              </span>
            )}
          </div>
          <div className="assign-team-members-modal-content-assign">
            <span className="assign-team-members-modal-content-assign-heading primary-font-regular seller-font-size-small">
              {assignedTeamMembersWhoAreWatcher?.length || 0} Watcher
              {assignedTeamMembersWhoAreWatcher?.length > 1 ? 's' : ''}
            </span>
            <span className="assign-team-members-modal-content-assign-bodyData">
              {assignedTeamMembersWhoAreWatcher?.length > 0 ? (
                assignedTeamMembersWhoAreWatcher?.map((member) => {
                  return (
                    <div
                      className="assign-team-members-modal-content-assign-member"
                      key={member?.teamMemberId}
                    >
                      <Avatar title={member?.teamMemberName} />
                      <div className="assign-team-members-modal-content-assign-member-info">
                        <span className="primary-font-regular seller font-size-regular">
                          {member.teamMemberName}
                        </span>
                        {toDelete === member?.teamMemberId && loading ? (
                          <Spinner color="#32A7E8" size="small" />
                        ) : (
                          <span className="deleteIcon">
                            <SHARED_SVGS.DeleteIcon
                              width={20}
                              height={20}
                              color="#dd360c"
                              className="assign-team-members-modal-content-assign-member-info-delete"
                              onClick={() => {
                                setToDelete(member?.teamMemberId);
                                onDeleteTeamMember({
                                  teamMemberId: member?.teamMemberId,
                                  conversationId,
                                  teamMemberName: member?.teamMemberName,
                                  status: 'remove',
                                });
                              }}
                            />
                          </span>
                        )}
                        {/* <span className="primar-font-regular seller-font-size-small"></span> */}
                      </div>
                    </div>
                  );
                })
              ) : (
                <span className="assign-team-members-modal-content-assign-member empty primary-font-regular">
                  No watchers are added
                </span>
              )}
            </span>
          </div>
        </div>
      </div>
      <div className="assign-team-members-backdrop" onClick={onClose} />
    </>
  );
};

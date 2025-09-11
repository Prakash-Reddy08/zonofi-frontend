import React from 'react';
import './assigned-team-members-modal.scss';
import { ConversationAssignee } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { Avatar } from '../../components';

interface AssignedTeamMembersModal {
  assignedTeamMembers: ConversationAssignee[];
  onAssignTeamMembers?: () => void;
  onClose?: () => void;
}

export const AssignedTeamMembersModal: React.FC<AssignedTeamMembersModal> = ({
  assignedTeamMembers,
  onAssignTeamMembers = () => {},
  onClose = () => {},
}) => {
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
            {assignedTeamMembers?.slice(0, 1)?.length > 0 ? (
              assignedTeamMembers?.slice(0, 1)?.map((member) => {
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
              {assignedTeamMembers?.slice(1)?.length || 0} Watcher
              {assignedTeamMembers?.slice(1)?.length > 1 ? 's' : ''}
            </span>
            {assignedTeamMembers?.slice(1)?.length > 0 ? (
              assignedTeamMembers?.slice(1)?.map((member) => {
                return (
                  <div
                    className="assign-team-members-modal-content-assign-watcher"
                    key={member?.teamMemberId}
                  >
                    <Avatar title={member?.teamMemberName} />
                    <div className="assign-team-members-modal-content-assign-watcher-info">
                      <span className="primary-font-regular seller font-size-regular">
                        {member.teamMemberName}
                      </span>
                      {/* <span className="primar-font-regular seller-font-size-small"></span> */}
                    </div>
                  </div>
                );
              })
            ) : (
              <span className="assign-team-members-modal-content-assign-watcher empty primary-font-regular">
                No watchers are added
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="assign-team-members-backdrop" onClick={onClose} />
    </>
  );
};
